import Link from "next/link";
import { formatPercent, getMovers, getSectors } from "@/lib/overview";
import type { Stock } from "@/lib/types";

function Mover({ label, stock }: { label: string; stock: Stock }) {
  const up = stock.dayChangePercent >= 0;
  return (
    <Link href={`/?ticker=${encodeURIComponent(stock.ticker)}`} className="ov-mover">
      <span className="ov-label">{label}</span>
      <span className="ov-mover-name">{stock.name}</span>
      <span className="ov-mover-code">{stock.ticker}</span>
      <span className={`ov-mover-change ${up ? "ov-up" : "ov-down"}`}>
        {formatPercent(stock.dayChangePercent)}
      </span>
    </Link>
  );
}

export default function MarketSnapshot({ stocks }: { stocks: Stock[] }) {
  const movers = getMovers(stocks);
  const sectors = getSectors(stocks);
  if (!movers || sectors.length === 0) return null;

  const maxAbs = Math.max(...sectors.map((sector) => Math.abs(sector.average)), 0.01);

  return (
    <div className="ov-cols">
      <div className="ov-movers">
        <Mover label="Biggest gainer today" stock={movers.gainer} />
        <Mover label="Biggest drop today" stock={movers.loser} />
      </div>

      <div>
        <span className="ov-label">Sector performance</span>
        <ul className="ov-sectors">
          {sectors.map((sector) => {
            const up = sector.average >= 0;
            const width = Math.max(4, (Math.abs(sector.average) / maxAbs) * 100);
            return (
              <li key={sector.id} className="ov-sector">
                <span className="ov-sector-name">{sector.label}</span>
                <span className="ov-bar">
                  <span
                    className={`ov-bar-fill ${up ? "ov-fill-up" : "ov-fill-down"}`}
                    style={{ width: `${width}%` }}
                  />
                </span>
                <span className={`ov-sector-value ${up ? "ov-up" : "ov-down"}`}>
                  {formatPercent(sector.average)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}