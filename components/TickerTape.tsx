import Link from "next/link";
import { formatPercent, getDirection } from "@/lib/format";
import type { Stock } from "@/lib/types";

type Props = {
  stocks: Stock[];
};

function shortSymbol(ticker: string) {
  return ticker.replace(/\.(NS|BO)$/, "");
}

function arrowFor(direction: string) {
  if (direction === "up") return "\u25B2";
  if (direction === "down") return "\u25BC";
  return "\u2013";
}

function Items({ stocks, hidden }: Props & { hidden?: boolean }) {
  return (
    <ul className="tt-list" aria-hidden={hidden || undefined}>
      {stocks.map((stock) => {
        const direction = getDirection(stock.dayChangePercent);
        return (
          <li key={stock.ticker} className="tt-item">
            <Link
              href={`/?ticker=${encodeURIComponent(stock.ticker)}`}
              tabIndex={hidden ? -1 : undefined}
            >
              <span className="tt-symbol">{shortSymbol(stock.ticker)}</span>
              <span className={`tt-change ${direction}`}>
                {arrowFor(direction)} {formatPercent(stock.dayChangePercent)}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function TickerTape({ stocks }: Props) {
  if (stocks.length === 0) return null;
  return (
    <div className="tt-bar" role="region" aria-label="Live market ticker">
      <div className="tt-track">
        <Items stocks={stocks} />
        <Items stocks={stocks} hidden />
      </div>
    </div>
  );
}