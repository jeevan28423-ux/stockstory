import Link from "next/link";
import type { CSSProperties } from "react";
import { formatPercent, getDirection } from "@/lib/format";
import type { Stock } from "@/lib/types";

type Props = {
  stocks: Stock[];
};

const FULL_INTENSITY_AT = 3;

function shortSymbol(ticker: string) {
  return ticker.replace(/\.(NS|BO)$/, "");
}

function tileColor(percent: number) {
  const strength = Math.min(Math.abs(percent) / FULL_INTENSITY_AT, 1);
  const alpha = (0.1 + strength * 0.45).toFixed(2);
  if (percent > 0) return `rgba(21, 128, 61, ${alpha})`;
  if (percent < 0) return `rgba(220, 38, 38, ${alpha})`;
  return "rgba(27, 43, 47, 0.07)";
}

export default function MarketMap({ stocks }: Props) {
  if (stocks.length === 0) {
    return <p className="news-empty">No market data available.</p>;
  }
  return (
    <div>
      <div className="mm-grid">
        {stocks.map((stock) => {
          const direction = getDirection(stock.dayChangePercent);
          const style = { "--mm-bg": tileColor(stock.dayChangePercent) } as CSSProperties;
          return (
            <Link
              key={stock.ticker}
              href={`/?ticker=${encodeURIComponent(stock.ticker)}`}
              className={`mm-tile ${direction}`}
              style={style}
              title={`${stock.name} (${stock.ticker})`}
            >
              <span className="mm-symbol">{shortSymbol(stock.ticker)}</span>
              <span className="mm-change">{formatPercent(stock.dayChangePercent)}</span>
            </Link>
          );
        })}
      </div>
      <p className="mm-legend">
        Each tile is one stock. Green means up today, red means down. Deeper color means a bigger move. Tap a tile to see why.
      </p>
    </div>
  );
}