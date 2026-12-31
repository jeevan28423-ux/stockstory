"use client";

import { useMemo, useState } from "react";
import StockCard from "@/components/StockCard";
import { TRACKED_STOCKS } from "@/lib/constants";
import type { CategoryId, SortMode, Stock, Timeframe } from "@/lib/types";

const PAGE_SIZE = 6;

const POPULAR_TICKERS = new Set(
  TRACKED_STOCKS.filter((stock) => stock.popular).map((stock) => stock.ticker),
);

type Props = {
  stocks: Stock[];
  category: CategoryId;
  sort: SortMode;
  timeframe: Timeframe;
};

function getChange(stock: Stock, timeframe: Timeframe) {
  if (timeframe === "1D") return stock.dayChangePercent;
  return stock.performance[timeframe]?.changePercent ?? 0;
}

export default function StockGrid({ stocks, category, sort, timeframe }: Props) {
  const [visible, setVisible] = useState(PAGE_SIZE);

  const items = useMemo(() => {
    const filtered =
      category === "all"
        ? [...stocks]
        : stocks.filter((stock) => stock.category === category);

    if (sort === "gainers") {
      return filtered.sort((a, b) => getChange(b, timeframe) - getChange(a, timeframe));
    }
    if (sort === "losers") {
      return filtered.sort((a, b) => getChange(a, timeframe) - getChange(b, timeframe));
    }
    return filtered.sort(
      (a, b) =>
        Number(POPULAR_TICKERS.has(b.ticker)) - Number(POPULAR_TICKERS.has(a.ticker)),
    );
  }, [stocks, category, sort, timeframe]);

  if (items.length === 0) {
    return <p className="news-empty">No stocks in this category.</p>;
  }

  return (
    <>
      <div className="stock-grid">
        {items.slice(0, visible).map((stock) => (
          <StockCard key={stock.ticker} stock={stock} timeframe={timeframe} />
        ))}
      </div>

      {visible < items.length && (
        <div className="more-row">
          <button
            type="button"
            className="chip"
            onClick={() => setVisible((count) => count + PAGE_SIZE)}
          >
            Show more
          </button>
        </div>
      )}
    </>
  );
}