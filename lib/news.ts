import Parser from "rss-parser";
import SentimentAnalyzer from "sentiment";
import mockNews from "../data/mock-news.json";
import { CACHE_TTL_SECONDS, TRACKED_STOCKS, type TrackedStock } from "./constants";
import { cleanHeadline } from "./reason";
import type { DataSource, NewsArticle, Sentiment } from "./types";

type FeedItem = Parser.Item & {
  source?: string | { _?: string };
};

type NewsTarget = Pick<TrackedStock, "ticker" | "name" | "market">;

const ARTICLES_PER_STOCK = 8;
const RAW_ITEMS_PER_STOCK = 25;
const NEWS_WINDOW = "when:3d";
const NAME_NOISE = new Set([
  "limited", "ltd", "inc", "incorporated", "corporation",
  "corp", "company", "co", "plc", "the",
]);
const ALIASES: Record<string, string[]> = {
  "LT.NS": ["l&t"],
  "M&M.NS": ["m&m"],
  "SBIN.NS": ["sbi"],
  "HINDUNILVR.NS": ["hul"],
  GOOGL: ["google"],
};

const FINANCE_WORDS: Record<string, number> = {
  surge: 3, surges: 3, surged: 3,
  soar: 3, soars: 3, soared: 3,
  rally: 2, rallies: 2, rallied: 2,
  jump: 2, jumps: 2, jumped: 2,
  beat: 2, beats: 2,
  upgrade: 2, upgrades: 2, upgraded: 2,
  win: 2, wins: 2,
  record: 1, profit: 1, order: 1,
  plunge: -3, plunges: -3, plunged: -3,
  crash: -3, crashes: -3, crashed: -3,
  fraud: -3,
  slump: -2, slumps: -2, slumped: -2,
  slide: -2, slides: -2, slid: -2,
  fall: -2, falls: -2, fell: -2,
  drop: -2, drops: -2, dropped: -2,
  miss: -2, misses: -2, missed: -2,
  downgrade: -2, downgrades: -2, downgraded: -2,
  cut: -2, cuts: -2,
  probe: -2, probes: -2,
  lawsuit: -2, loss: -2, losses: -2,
  weak: -2, selloff: -2,
  tumble: -2, tumbles: -2,
};

const analyzer = new SentimentAnalyzer();
const parser = new Parser({ customFields: { item: ["source"] } });
const mockArticles = sortNewestFirst(mockNews as NewsArticle[]);

function sortNewestFirst(articles: NewsArticle[]): NewsArticle[] {
  return [...articles].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
}

function scoreHeadline(title: string): { score: number; sentiment: Sentiment } {
  const { score } = analyzer.analyze(title, { extras: FINANCE_WORDS });
  if (score > 0) return { score, sentiment: "Positive" };
  if (score < 0) return { score, sentiment: "Negative" };
  return { score, sentiment: "Neutral" };
}

function nameTokens(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/,/g, " ")
    .split(/\s+/)
    .map((token) => token.replace(/\.$/, ""))
    .filter((token) => token && !NAME_NOISE.has(token));
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildMatcher(stock: NewsTarget): RegExp {
  const tokens = nameTokens(stock.name);
  const terms = new Set<string>([tokens.join(" ")]);

  const base = stock.ticker.replace(/\.(NS|BO)$/i, "").toLowerCase();
  if (base.length >= 3) terms.add(base);

  const first = tokens[0]?.split(".")[0];
  if (first && first.length >= 4) {
    const sharedElsewhere = TRACKED_STOCKS.some(
      (other) =>
        other.ticker !== stock.ticker && nameTokens(other.name).includes(first),
    );
    if (!sharedElsewhere) terms.add(first);
  }

  for (const alias of ALIASES[stock.ticker] ?? []) terms.add(alias);
  terms.delete("");

  const alternatives = [...terms].map(escapeRegExp).join("|");
  return new RegExp(`(^|[^a-z0-9])(?:${alternatives})($|[^a-z0-9])`, "i");
}

function feedUrl(stock: NewsTarget): string {
  const query = encodeURIComponent(`${stock.name} stock ${NEWS_WINDOW}`);
  const locale =
    stock.market === "US"
      ? "hl=en-US&gl=US&ceid=US:en"
      : "hl=en-IN&gl=IN&ceid=IN:en";
  return `https://news.google.com/rss/search?q=${query}&${locale}`;
}

function toIsoDate(value: string | undefined): string {
  const time = value ? new Date(value).getTime() : Number.NaN;
  return new Date(Number.isNaN(time) ? Date.now() : time).toISOString();
}

function sourceName(item: FeedItem, rawTitle: string): string {
  const field = item.source;
  if (typeof field === "string" && field.trim()) return field.trim();
  if (field && typeof field === "object" && field._?.trim()) return field._.trim();
  const match = rawTitle.match(/\s-\s([^-]+)$/);
  return match ? match[1].trim() : "Google News";
}

function toArticle(item: FeedItem, ticker: string): NewsArticle | null {
  const rawTitle = item.title ?? "";
  const url = item.link ?? "";
  if (!rawTitle || !url) return null;
  const title = cleanHeadline(rawTitle);
  const { score, sentiment } = scoreHeadline(title);
  return {
    id: url,
    title,
    url,
    source: sourceName(item, rawTitle),
    publishedAt: toIsoDate(item.pubDate),
    ticker,
    sentiment,
    score,
  };
}

async function fetchStockNews(stock: NewsTarget): Promise<NewsArticle[]> {
  const response = await fetch(feedUrl(stock), {
    headers: { "User-Agent": "Mozilla/5.0 (StockAnalyzer)" },
    next: { revalidate: CACHE_TTL_SECONDS },
  });
  if (!response.ok) {
    throw new Error(`News feed failed for ${stock.ticker}: ${response.status}`);
  }
  const xml = await response.text();
  const feed = await parser.parseString(xml);
  const items = (feed.items as FeedItem[]).slice(0, RAW_ITEMS_PER_STOCK);
  const matcher = buildMatcher(stock);
  return items
    .map((item) => toArticle(item, stock.ticker))
    .filter((article): article is NewsArticle => article !== null)
    .filter((article) => matcher.test(article.title))
    .slice(0, ARTICLES_PER_STOCK);
}

function removeDuplicates(articles: NewsArticle[]): NewsArticle[] {
  const seen = new Set<string>();
  return articles.filter((article) => {
    const key = `${article.ticker}|${article.title.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export async function getNewsForStock(stock: NewsTarget): Promise<NewsArticle[]> {
  try {
    return sortNewestFirst(removeDuplicates(await fetchStockNews(stock)));
  } catch (error) {
    console.error(error);
    return [];
  }
}

const NEWS_CONCURRENCY = 5;

async function fetchAllNews(): Promise<PromiseSettledResult<NewsArticle[]>[]> {
  const results: PromiseSettledResult<NewsArticle[]>[] = new Array(TRACKED_STOCKS.length);
  let next = 0;

  async function worker() {
    while (next < TRACKED_STOCKS.length) {
      const index = next;
      next += 1;
      try {
        const value = await fetchStockNews(TRACKED_STOCKS[index]);
        results[index] = { status: "fulfilled", value };
      } catch (reason) {
        results[index] = { status: "rejected", reason };
      }
    }
  }

  await Promise.all(Array.from({ length: NEWS_CONCURRENCY }, () => worker()));
  return results;
}
export async function getNewsArticles(): Promise<{
  source: DataSource;
  articles: NewsArticle[];
}> {
  const results = await fetchAllNews();
  const articles = results.flatMap((result) => {
    if (result.status === "fulfilled") return result.value;
    console.error(result.reason);
    return [];
  });
  if (articles.length === 0) {
    return { source: "mock", articles: mockArticles };
  }
  return { source: "live", articles: sortNewestFirst(removeDuplicates(articles)) };
}
const HISTORY_LIMIT = 40;

function rangeUrl(stock: NewsTarget, range: string): string {
  const query = encodeURIComponent(`${stock.name} stock ${range}`);
  const locale =
    stock.market === "US"
      ? "hl=en-US&gl=US&ceid=US:en"
      : "hl=en-IN&gl=IN&ceid=IN:en";
  return `https://news.google.com/rss/search?q=${query}&${locale}`;
}

async function fetchRange(stock: NewsTarget, range: string): Promise<NewsArticle[]> {
  const response = await fetch(rangeUrl(stock, range), {
    headers: { "User-Agent": "Mozilla/5.0 (StockAnalyzer)" },
    next: { revalidate: CACHE_TTL_SECONDS },
  });
  if (!response.ok) {
    throw new Error(`News feed failed for ${stock.ticker}: ${response.status}`);
  }
  const feed = await parser.parseString(await response.text());
  const matcher = buildMatcher(stock);
  return (feed.items as FeedItem[])
    .map((item) => toArticle(item, stock.ticker))
    .filter((article): article is NewsArticle => article !== null)
    .filter((article) => matcher.test(article.title));
}

export async function getStockNewsHistory(stock: NewsTarget): Promise<NewsArticle[]> {
  const results = await Promise.allSettled([
    fetchRange(stock, "when:7d"),
    fetchRange(stock, "when:1y"),
  ]);
  const articles = results.flatMap((result) => {
    if (result.status === "fulfilled") return result.value;
    console.error(result.reason);
    return [];
  });
  return sortNewestFirst(removeDuplicates(articles)).slice(0, HISTORY_LIMIT);
}