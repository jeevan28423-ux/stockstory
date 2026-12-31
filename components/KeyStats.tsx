import type { Stock } from "@/lib/types";

type Props = {
  stock: Stock;
};

type Row = {
  label: string;
  value: string;
};

function currencyPrefix(stock: Stock): string {
  return stock.currency === "INR" ? "\u20b9" : "$";
}

function formatMoney(value: number, stock: Stock): string {
  const amount = value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${currencyPrefix(stock)}${amount}`;
}

function formatCompact(value: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatRange(low: number | null, high: number | null, stock: Stock): string | null {
  if (low === null || high === null) return null;
  return `${formatMoney(low, stock)} \u2013 ${formatMoney(high, stock)}`;
}

export default function KeyStats({ stock }: Props) {
  const stats = stock.stats;
  if (!stats) return null;

  const candidates: { label: string; value: string | null }[] = [
    { label: "Day range", value: formatRange(stats.dayLow, stats.dayHigh, stock) },
    { label: "52-week range", value: formatRange(stats.week52Low, stats.week52High, stock) },
    {
      label: "Volume",
      value: stats.volume === null ? null : formatCompact(stats.volume),
    },
    {
      label: "Market cap",
      value: stats.marketCap === null
        ? null
        : `${currencyPrefix(stock)}${formatCompact(stats.marketCap)}`,
    },
  ];

  const rows = candidates.filter((row): row is Row => row.value !== null);
  if (rows.length === 0) return null;

  return (
    <dl className="stat-grid">
      {rows.map((row) => (
        <div key={row.label} className="stat">
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}