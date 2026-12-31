import Link from "next/link";
import { CATEGORY_LABELS } from "@/lib/constants";
import { formatPercent } from "@/lib/overview";
import type { Stock, StockCategoryId } from "@/lib/types";

type Props = {
  category: StockCategoryId;
  stocks: Stock[];
};

function formatPrice(stock: Stock): string {
  const prefix = stock.currency === "INR" ? "\u20b9" : "$";
  const amount = stock.price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${prefix}${amount}`;
}

export default function Peers({ category, stocks }: Props) {
  if (stocks.length === 0) return null;
  return (
    <section className="peers">
      <h2 className="section-title">More in {CATEGORY_LABELS[category]}</h2>
      <div className="peer-grid">
        {stocks.map((stock) => (
          <Link
            key={stock.ticker}
            href={`/?ticker=${encodeURIComponent(stock.ticker)}`}
            className="peer-card"
          >
            <span className="peer-name">{stock.name}</span>
            <span className="peer-ticker">{stock.ticker}</span>
            <span className="peer-price">{formatPrice(stock)}</span>
            <span className={stock.dayChangePercent >= 0 ? "ov-up" : "ov-down"}>
              {formatPercent(stock.dayChangePercent)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}