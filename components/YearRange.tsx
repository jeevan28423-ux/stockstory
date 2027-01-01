import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { formatPercent } from "@/lib/overview";
import type { Stock } from "@/lib/types";

type Row = { stock: Stock; position: number; low: number; high: number };

const NEAR_HIGH_AT = 80;
const NEAR_LOW_AT = 20;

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
      low,
      high,
      position: Math.round(((stock.price - low) / (high - low)) * 100),
    });
  }
  return rows;
}

function describe(position: number) {
  if (position >= NEAR_HIGH_AT) return { text: "Near high", tone: "up" };
  if (position <= NEAR_LOW_AT) return { text: "Near low", tone: "down" };
  return { text: `${position}% of range`, tone: "flat" };
}

function RangeList({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <div>
      <span className="ov-label">{label}</span>
      <ul className="yrw-list">
        {rows.map(({ stock, position, low, high }) => {
          const note = describe(position);
          const dayTone = stock.dayChangePercent >= 0 ? "up" : "down";
          return (
            <li key={stock.ticker}>
              <Link
                href={`/?ticker=${encodeURIComponent(stock.ticker)}`}
                className="yrw-row"
              >
                <span className="yrw-top">
                  <span className="yrw-name">{stock.name}</span>
                  <span className={`yrw-day ${dayTone}`}>
                    {formatPercent(stock.dayChangePercent)}
                  </span>
                </span>
                <span className="yrw-track">
                  <span className="yrw-dot" style={{ left: `${position}%` }} />
                </span>
                <span className="yrw-scale">
                  <span>{formatPrice(low, stock.currency)}</span>
                  <span className={`yrw-note ${note.tone}`}>{note.text}</span>
                  <span>{formatPrice(high, stock.currency)}</span>
                </span>
              </Link>
            </li>
          );
        })}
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
        The dot shows where today&apos;s price sits between the past year&apos;s
        low and high. Based on daily closes, so highs and lows are approximate.
      </p>
    </>
  );
}