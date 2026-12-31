"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import StockCard from "@/components/StockCard";
import { DEFAULT_TIMEFRAME, TIMEFRAMES } from "@/lib/constants";
import { useWatchlist } from "@/hooks/useWatchlist";
import type {
  DataSource,
  Stock,
  StocksResponse,
  Timeframe,
} from "@/lib/types";

type Props = {
  stocks: Stock[];
  source: DataSource;
};

async function fetchStock(ticker: string): Promise<Stock | null> {
  try {
    const response = await fetch(
      `/api/stocks?ticker=${encodeURIComponent(ticker)}`,
    );
    if (!response.ok) return null;
    const data = (await response.json()) as StocksResponse;
    return data.stocks[0] ?? null;
  } catch {
    return null;
  }
}

export default function WatchlistView({ stocks, source }: Props) {
  const { tickers } = useWatchlist();
  const [timeframe, setTimeframe] = useState<Timeframe>(DEFAULT_TIMEFRAME);
  const [extra, setExtra] = useState<Record<string, Stock | null>>({});
  const requested = useRef(new Set<string>());

  const missing = tickers.filter(
    (ticker) => !stocks.some((stock) => stock.ticker === ticker),
  );
  const missingKey = missing.join(",");

  useEffect(() => {
    async function loadMissing() {
      for (const ticker of missingKey ? missingKey.split(",") : []) {
        if (requested.current.has(ticker)) continue;
        requested.current.add(ticker);
        const stock = await fetchStock(ticker);
        setExtra((current) => ({ ...current, [ticker]: stock }));
      }
    }
    loadMissing();
  }, [missingKey]);

  const saved = tickers
    .map(
      (ticker) =>
        stocks.find((stock) => stock.ticker === ticker) ?? extra[ticker],
    )
    .filter((stock): stock is Stock => Boolean(stock));

  const loading = missing.filter((ticker) => extra[ticker] === undefined);
  const failed = missing.filter((ticker) => extra[ticker] === null);

  if (tickers.length === 0) {
    return (
      <p className="news-empty">
        Your watchlist is empty. Tap the star on any stock card to add it, or{" "}
        <Link href="/" className="nav-link">
          browse popular stocks
        </Link>
        .
      </p>
    );
  }

  return (
    <>
      <div className="controls">
        <div className="group">
          {TIMEFRAMES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={timeframe === item.id ? "chip active" : "chip"}
              aria-pressed={timeframe === item.id}
              onClick={() => setTimeframe(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {source === "mock" && (
        <p className="notice">
          Showing sample data. Live prices are temporarily unavailable.
        </p>
      )}

      {loading.length > 0 && (
        <p className="muted">Loading {loading.join(", ")}…</p>
      )}

      {failed.length > 0 && (
        <p className="muted">
          Couldn&apos;t load {failed.join(", ")} right now. Refresh in a few
          minutes.
        </p>
      )}

      <div className="stock-grid">
        {saved.map((stock) => (
          <StockCard key={stock.ticker} stock={stock} timeframe={timeframe} />
        ))}
      </div>
    </>
  );
}