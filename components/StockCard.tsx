"use client";

import { useWatchlist } from "@/hooks/useWatchlist";
import { formatPercent, formatPrice, getDirection } from "@/lib/format";
import type { Stock, Timeframe } from "@/lib/types";
import ReasonPill from "./ReasonPill";
import StockChart from "./StockChart";

type Props = {
  stock: Stock;
  timeframe: Timeframe;
};

function arrowFor(direction: string) {
  if (direction === "up") return "\u25B2";
  if (direction === "down") return "\u25BC";
  return "\u2013";
}

export default function StockCard({ stock, timeframe }: Props) {
  const { has, toggle } = useWatchlist();
  const saved = has(stock.ticker);
  const performance = stock.performance[timeframe] ?? { changePercent: 0, points: [] };
  const chartDirection = getDirection(performance.changePercent);
  const chipPercent = timeframe === "1D" ? stock.dayChangePercent : performance.changePercent;
  const chipDirection = getDirection(chipPercent);
  const sign = stock.dayChange > 0 ? "+" : "";

  return (
    <article className="card stock-card">
      <div className="stock-head">
        <div>
          <div className="stock-name">{stock.name}</div>
          <div className="stock-ticker">{stock.ticker}</div>
        </div>
        <button
          className={`star-btn${saved ? " saved" : ""}`}
          onClick={() => toggle(stock.ticker)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${stock.name} from watchlist` : `Add ${stock.name} to watchlist`}
          title={saved ? "Remove from watchlist" : "Add to watchlist"}
        >
          {saved ? "\u2605" : "\u2606"}
        </button>
      </div>
      <div>
        <div className="sc-row">
          <div className="stock-price sc-price">{formatPrice(stock.price, stock.currency)}</div>
          <div className={`sc-chip ${chipDirection}`}>
            {timeframe !== "1D" && <span className="sc-tf">{timeframe}</span>}
            <span>{arrowFor(chipDirection)}</span>
            <span>{formatPercent(chipPercent)}</span>
          </div>
        </div>
        <div className="sc-sub">
          {sign}
          {formatPrice(stock.dayChange, stock.currency)} today
        </div>
      </div>
      <StockChart
        points={performance.points}
        direction={chartDirection}
        timeframe={timeframe}
        currency={stock.currency}
      />
      <ReasonPill reason={stock.reason} />
    </article>
  );
}