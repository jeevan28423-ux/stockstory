import { CATEGORY_LABELS, TRACKED_STOCKS } from "./constants";
import type { NewsArticle, Stock, StockCategoryId } from "./types";

export function formatPercent(value: number): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function getMovers(stocks: Stock[]) {
  if (stocks.length < 2) return null;
  const sorted = [...stocks].sort((a, b) => b.dayChangePercent - a.dayChangePercent);
  return { gainer: sorted[0], loser: sorted[sorted.length - 1] };
}

export type SectorRow = {
  id: StockCategoryId;
  label: string;
  average: number;
  count: number;
};

export function getSectors(stocks: Stock[]): SectorRow[] {
  const totals = new Map<StockCategoryId, { sum: number; count: number }>();
  for (const stock of stocks) {
    const entry = totals.get(stock.category) ?? { sum: 0, count: 0 };
    entry.sum += stock.dayChangePercent;
    entry.count += 1;
    totals.set(stock.category, entry);
  }
  return [...totals.entries()]
    .map(([id, total]) => ({
      id,
      label: CATEGORY_LABELS[id] ?? id,
      average: Math.round((total.sum / total.count) * 100) / 100,
      count: total.count,
    }))
    .sort((a, b) => b.average - a.average);
}

export function getMood(articles: NewsArticle[]) {
  const total = articles.length;
  const positive = articles.filter((article) => article.sentiment === "Positive").length;
  const negative = articles.filter((article) => article.sentiment === "Negative").length;
  const bullish = total === 0 ? 0 : Math.round((positive / total) * 100);
  const bearish = total === 0 ? 0 : Math.round((negative / total) * 100);
  const neutral = total === 0 ? 0 : Math.max(0, 100 - bullish - bearish);
  const gap = bullish - bearish;
  const label = gap > 10 ? "Leaning bullish" : gap < -10 ? "Leaning bearish" : "Mixed";
  return { total, bullish, bearish, neutral, label };
}

export function getBuzz(articles: NewsArticle[], limit = 5) {
  const counts = new Map<string, number>();
  for (const article of articles) {
    counts.set(article.ticker, (counts.get(article.ticker) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([ticker, count]) => ({
      ticker,
      count,
      name: TRACKED_STOCKS.find((stock) => stock.ticker === ticker)?.name ?? ticker,
    }));
}