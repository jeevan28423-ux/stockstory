import type { NewsArticle, Sentiment, Stock, StockReason } from "./types";

const MIN_MOVE_PERCENT = 0.1;
const RECENT_WINDOW_MS = 72 * 60 * 60 * 1000;
const MAX_REASON_LENGTH = 90;

export function cleanHeadline(title: string): string {
  return title.replace(/\s+-\s+[^-]+$/, "").replace(/\s+/g, " ").trim();
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  const safe = lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${safe.trimEnd()}\u2026`;
}

function timeOf(article: NewsArticle): number {
  const time = new Date(article.publishedAt).getTime();
  return Number.isNaN(time) ? 0 : time;
}

function wantedSentiment(changePercent: number): Sentiment {
  return changePercent > 0 ? "Positive" : "Negative";
}

export function pickReason(
  stock: Pick<Stock, "ticker" | "dayChangePercent">,
  articles: NewsArticle[],
  now: number = Date.now(),
): StockReason | null {
  if (Math.abs(stock.dayChangePercent) < MIN_MOVE_PERCENT) return null;

  const tickerArticles = articles.filter((article) => article.ticker === stock.ticker);
  const recent = tickerArticles.filter((article) => now - timeOf(article) <= RECENT_WINDOW_MS);
  const pool = recent.length > 0 ? recent : tickerArticles;

  const wanted = wantedSentiment(stock.dayChangePercent);
  const matching = pool
    .filter((article) => article.sentiment === wanted)
    .sort((a, b) => timeOf(b) - timeOf(a) || Math.abs(b.score) - Math.abs(a.score));

  const best = matching[0];
  if (!best) return null;

  return {
    text: truncate(cleanHeadline(best.title), MAX_REASON_LENGTH),
    url: best.url,
  };
}

export function attachReasons(stocks: Stock[], articles: NewsArticle[], now?: number): Stock[] {
  return stocks.map((stock) => ({
    ...stock,
    reason: pickReason(stock, articles, now),
  }));
}