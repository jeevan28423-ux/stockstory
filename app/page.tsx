import Link from "next/link";
import { Suspense } from "react";
import Dashboard from "@/components/Dashboard";
import NewsFeed from "@/components/NewsFeed";
import StockDetail from "@/components/StockDetail";
import { TRACKED_STOCKS } from "@/lib/constants";
import { getNewsArticles, getStockNewsHistory } from "@/lib/news";
import { getStockByTicker, getStocks } from "@/lib/stocks";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const LATEST_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;

type PageProps = {
  searchParams: Promise<{ ticker?: string | string[] }>;
};

async function StocksSection() {
  const { stocks, source } = await getStocks();
  return <Dashboard stocks={stocks} source={source} />;
}

async function NewsSection() {
  const { articles, source } = await getNewsArticles();
  return <NewsFeed articles={articles} source={source} />;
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

  return <StockDetail stock={stock} latest={latest} earlier={earlier} />;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const raw = Array.isArray(params.ticker) ? params.ticker[0] : params.ticker;
  const ticker = raw?.trim() ? raw.trim() : null;

  if (ticker) {
    return (
      <section className="section">
        <Suspense
          key={ticker}
          fallback={<p className="muted">Loading {ticker.toUpperCase()}…</p>}
        >
          <StockDetailSection ticker={ticker} />
        </Suspense>
      </section>
    );
  }

  return (
    <>
      <section className="section">
        <h2 className="section-title">Popular Stocks</h2>
        <Suspense fallback={<p className="muted">Loading stocks…</p>}>
          <StocksSection />
        </Suspense>
      </section>

      <section className="section">
        <h2 className="section-title">News &amp; Why It Moved</h2>
        <Suspense fallback={<p className="muted">Loading news…</p>}>
          <NewsSection />
        </Suspense>
      </section>
    </>
  );
}

function splitByAge<T extends { publishedAt: string }>(articles: T[]) {
  const cutoff = Date.now() - LATEST_WINDOW_MS;
  return {
    latest: articles.filter((article) => Date.parse(article.publishedAt) >= cutoff),
    earlier: articles.filter((article) => Date.parse(article.publishedAt) < cutoff),
  };
}
