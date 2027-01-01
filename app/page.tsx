import Link from "next/link";
import { Suspense } from "react";
import Dashboard from "@/components/Dashboard";
import YearRange from "@/components/YearRange";
import Hero from "@/components/Hero";
import Glossary from "@/components/Glossary";
import HowItWorks from "@/components/HowItWorks";
import IndicesStrip from "@/components/IndicesStrip";
import MarketMap from "@/components/MarketMap";
import MarketMood from "@/components/MarketMood";
import MarketStatus from "@/components/MarketStatus";
import NewsFeed from "@/components/NewsFeed";
import { DetailSkeleton, NewsSkeleton, StocksSkeleton } from "@/components/Skeletons";
import StockDetail from "@/components/StockDetail";
import TickerTape from "@/components/TickerTape";
import { TRACKED_STOCKS } from "@/lib/constants";
import { getNewsArticles, getStockNewsHistory } from "@/lib/news";
import { getStockByTicker, getStocks } from "@/lib/stocks";
import type { Stock, StockCategoryId } from "@/lib/types";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const LATEST_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const PEER_COUNT = 4;

type PageProps = {
  searchParams: Promise<{ ticker?: string | string[] }>;
};

function splitByAge<T extends { publishedAt: string }>(articles: T[]) {
  const cutoff = Date.now() - LATEST_WINDOW_MS;
  return {
    latest: articles.filter((article) => Date.parse(article.publishedAt) >= cutoff),
    earlier: articles.filter((article) => Date.parse(article.publishedAt) < cutoff),
  };
}

async function getPeers(symbol: string, category: StockCategoryId): Promise<Stock[]> {
  const { stocks } = await getStocks();
  return stocks
    .filter((item) => item.category === category && item.ticker !== symbol)
    .slice(0, PEER_COUNT);
}

async function StocksArea() {
  const { stocks, source } = await getStocks();
  const tapeItems = stocks.map((stock) => ({
    ticker: stock.ticker,
    change: stock.dayChangePercent,
  }));
  return (
    <>
      <TickerTape items={tapeItems} />
      <section className="section">
        <h2 className="section-title">Market Map</h2>
        <MarketMap stocks={stocks} />
      </section>
      <section className="section">
        <h2 className="section-title">Popular Stocks</h2>
        <Dashboard stocks={stocks} source={source} />
      </section>
      <section className="section">
        <h2 className="section-title">Year Range Watch</h2>
        <YearRange stocks={stocks} />
      </section>
    </>
  );
}

async function NewsSection() {
  const { articles, source } = await getNewsArticles();
  return (
    <>
      <MarketMood articles={articles} />
      <NewsFeed articles={articles} source={source} />
    </>
  );
}

async function StockDetailSection({ ticker }: { ticker: string }) {
  const symbol = ticker.toUpperCase();
  const stock = await getStockByTicker(symbol);

  if (!stock) {
    return (
      <div className="state-page">
        <h1>Couldn&apos;t load {symbol}</h1>
        <p>
          Only US stocks and NSE/BSE tickers (.NS, .BO) are supported, and Yahoo
          may be busy. Check the symbol or try again in a few minutes.
        </p>
        <Link href="/" className="chip">
          Back to all stocks
        </Link>
      </div>
    );
  }

  const target = TRACKED_STOCKS.find((item) => item.ticker === symbol) ?? stock;
  const articles = await getStockNewsHistory(target);
  const { latest, earlier } = splitByAge(articles);
  const isTracked = TRACKED_STOCKS.some((item) => item.ticker === symbol);
  const peers = isTracked ? await getPeers(symbol, stock.category) : [];

  return (
    <StockDetail stock={stock} latest={latest} earlier={earlier} peers={peers} />
  );
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const raw = Array.isArray(params.ticker) ? params.ticker[0] : params.ticker;
  const ticker = raw?.trim() ? raw.trim() : null;

  if (ticker) {
    return (
      <section className="section">
        <Suspense key={ticker} fallback={<DetailSkeleton label={ticker.toUpperCase()} />}>
          <StockDetailSection ticker={ticker} />
        </Suspense>
      </section>
    );
  }

  return (
    <>
      <Hero />
      <MarketStatus />
      <Suspense fallback={null}>
        <IndicesStrip />
      </Suspense>
      <Suspense
        fallback={
          <section className="section">
            <StocksSkeleton />
          </section>
        }
      >
        <StocksArea />
      </Suspense>
      <section className="section">
        <h2 className="section-title">News &amp; Why It Moved</h2>
        <Suspense fallback={<NewsSkeleton />}>
          <NewsSection />
        </Suspense>
      </section>
      <section className="section">
        <h2 className="section-title">How It Works</h2>
        <HowItWorks />
      </section>
      <section className="section">
        <h2 className="section-title">Stock Terms in Plain English</h2>
        <Glossary />
      </section>
    </>
  );
}