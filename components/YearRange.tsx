import Link from "next/link";
import { formatPercent } from "@/lib/overview";
import type { Stock } from "@/lib/types";

type Row = { stock: Stock; position: number };

function getRows(stocks: Stock[]): Row[] {
  const rows: Row[] = [];
  for (const stock of stocks) {
    const closes = stock.performance["1Y"].points.map((point) => point.close);
    if (closes.length < 20) continue;
    const high = Math.max(...closes, stock.price);
    const low = Math.min(...closes, stock.price);
    if (high === low) continue;
    rows.push({
      stock,
      position: Math.round(((stock.price - low) / (high - low)) * 100),
    });
  }
  return rows;
}

function RangeList({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <div>
      <span className="ov-label">{label}</span>
      <ul className="yr-list">
        {rows.map(({ stock, position }) => (
          <li key={stock.ticker}>
            <Link href={`/?ticker=${encodeURIComponent(stock.ticker)}`} className="yr-row">
              <span className="yr-name">{stock.name}</span>
              <span className={stock.dayChangePercent >= 0 ? "ov-up yr-day" : "ov-down yr-day"}>
                {formatPercent(stock.dayChangePercent)}
              </span>
              <span className="yr-bar">
                <span className="yr-fill" style={{ width: `${Math.max(3, position)}%` }} />
              </span>
              <span className="yr-pos">{position}% of range</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function YearRange({ stocks }: { stocks: Stock[] }) {
  const rows = getRows(stocks);
  if (rows.length < 6) return null;

  const highs = [...rows].sort((a, b) => b.position - a.position).slice(0, 4);
  const lows = [...rows].sort((a, b) => a.position - b.position).slice(0, 4);

  return (
    <>
      <div className="ov-cols">
        <RangeList label="Near 1-year highs" rows={highs} />
        <RangeList label="Near 1-year lows" rows={lows} />
      </div>
      <p className="yr-note">
        100% means at the top of the past year&apos;s range, 0% at the bottom. Based
        on daily closes, so highs and lows are approximate.
      </p>
    </>
  );
}