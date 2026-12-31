import { getIndices } from "@/lib/indices";
import { formatPercent } from "@/lib/overview";

function formatPrice(value: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default async function IndicesStrip() {
  const indices = await getIndices();
  if (indices.length === 0) return null;

  return (
    <div className="ov-indices">
      {indices.map((index) => (
        <div key={index.symbol} className="ov-index">
          <span className="ov-label">{index.name}</span>
          <span className="ov-index-price">{formatPrice(index.price)}</span>
          <span className={index.changePercent >= 0 ? "ov-up" : "ov-down"}>
            {formatPercent(index.changePercent)}
          </span>
        </div>
      ))}
    </div>
  );
}