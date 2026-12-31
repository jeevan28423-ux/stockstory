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

export default function StockCard({ stock, timeframe }: Props) {
  const { has, toggle } = useWatchlist();
  const saved = has(stock.ticker);

  const performance = stock.performance[timeframe] ?? { changePercent: 0, points: [] };
  const dayDirection = getDirection(stock.dayChangePercent);
  const chartDirection = getDirection(performance.changePercent);
  const periodDirection = getDirection(performance.changePercent);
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
          {saved ? "★" : "☆"}
        </button>
      </div>

      <div>
        <div className="stock-price">{formatPrice(stock.price, stock.currency)}</div>
        <div className={`stock-change ${dayDirection === "flat" ? "muted" : dayDirection}`}>
          {sign}
          {formatPrice(stock.dayChange, stock.currency)} ({formatPercent(stock.dayChangePercent)}) today
        </div>
        {timeframe !== "1D" && (
          <div className="period-row">
            <span className="muted">{timeframe} </span>
            <span className={periodDirection === "flat" ? "muted" : periodDirection}>
              {formatPercent(performance.changePercent)}
            </span>
          </div>
        )}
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