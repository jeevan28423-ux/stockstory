import YahooFinance from "yahoo-finance2";
import { unstable_cache } from "next/cache";
import { CACHE_TTL_SECONDS, TRACKED_STOCKS, type TrackedStock } from "./constants";
import type { ChartPoint, Performance, Stock, StockStats } from "./types";

const yahooFinance = new YahooFinance();

export type StockSnapshot = Omit<Stock, "reason">;

type QuoteSummary = {
  price: number;
  change: number;
  changePercent: number;
};

type StockCharts = {
  intraday: ChartPoint[];
  daily: ChartPoint[];
};

type StatsSource = {
  regularMarketDayHigh?: unknown;
  regularMarketDayLow?: unknown;
  fiftyTwoWeekHigh?: unknown;
  fiftyTwoWeekLow?: unknown;
  regularMarketVolume?: unknown;
  marketCap?: unknown;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const REQUEST_GAP_MS = 300;
const MAX_DAY_POINTS = 60;
const MAX_WEEK_POINTS = 70;
const MAX_YEAR_POINTS = 100;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function optionalNumber(value: unknown): number | null {
  return isNumber(value) ? round2(value) : null;
}

function readStats(quote: object): StockStats {
  const source = quote as StatsSource;
  return {
    dayHigh: optionalNumber(source.regularMarketDayHigh),
    dayLow: optionalNumber(source.regularMarketDayLow),
    week52High: optionalNumber(source.fiftyTwoWeekHigh),
    week52Low: optionalNumber(source.fiftyTwoWeekLow),
    volume: optionalNumber(source.regularMarketVolume),
    marketCap: optionalNumber(source.marketCap),
  };
}

async function fetchQuotes(symbols: string[]): Promise<Record<string, QuoteSummary>> {
  const quotes = await yahooFinance.quote(symbols);
  const summaries: Record<string, QuoteSummary> = {};
  for (const quote of quotes) {
    const { symbol, regularMarketPrice, regularMarketChange, regularMarketChangePercent } = quote;
    if (
      !isNumber(regularMarketPrice) ||
      !isNumber(regularMarketChange) ||
      !isNumber(regularMarketChangePercent)
    ) {
      continue;
    }
    summaries[symbol] = {
      price: regularMarketPrice,
      change: regularMarketChange,
      changePercent: regularMarketChangePercent,
    };
  }
  return summaries;
}

async function fetchPoints(
  ticker: string,
  days: number,
  interval: "5m" | "1d",
): Promise<ChartPoint[]> {
  const period2 = new Date();
  const period1 = new Date(period2.getTime() - days * DAY_MS);
  const result = await yahooFinance.chart(ticker, { period1, period2, interval });
  return result.quotes.flatMap((point) =>
    isNumber(point.close)
      ? [{ time: new Date(point.date).toISOString(), close: round2(point.close) }]
      : [],
  );
}

async function fetchCharts(ticker: string): Promise<StockCharts> {
  const [intraday, daily] = await Promise.all([
    fetchPoints(ticker, 7, "5m"),
    fetchPoints(ticker, 365, "1d"),
  ]);
  return { intraday, daily };
}

function thin(points: ChartPoint[], maxPoints: number): ChartPoint[] {
  if (points.length <= maxPoints) return points;
  const step = Math.ceil(points.length / maxPoints);
  return points.filter((_, index) => index % step === 0 || index === points.length - 1);
}

function lastSession(points: ChartPoint[]): ChartPoint[] {
  if (points.length === 0) return points;
  const lastDay = points[points.length - 1].time.slice(0, 10);
  return points.filter((point) => point.time.slice(0, 10) === lastDay);
}

function lastDays(points: ChartPoint[], days: number): ChartPoint[] {
  const cutoff = Date.now() - days * DAY_MS;
  return points.filter((point) => Date.parse(point.time) >= cutoff);
}

function toPerformance(points: ChartPoint[]): Performance {
  if (points.length < 2) return { changePercent: 0, points };
  const first = points[0].close;
  const last = points[points.length - 1].close;
  const changePercent = first === 0 ? 0 : round2(((last - first) / first) * 100);
  return { changePercent, points };
}

function buildStock(
  stock: TrackedStock,
  quote: QuoteSummary,
  charts: StockCharts,
): StockSnapshot {
  return {
    ticker: stock.ticker,
    name: stock.name,
    market: stock.market,
    category: stock.category,
    currency: stock.currency,
    price: round2(quote.price),
    dayChange: round2(quote.change),
    dayChangePercent: round2(quote.changePercent),
    performance: {
      "1D": toPerformance(thin(lastSession(charts.intraday), MAX_DAY_POINTS)),
      "1W": toPerformance(thin(charts.intraday, MAX_WEEK_POINTS)),
      "1M": toPerformance(lastDays(charts.daily, 30)),
      "1Y": toPerformance(thin(charts.daily, MAX_YEAR_POINTS)),
    },
  };
}

async function loadSnapshots(): Promise<StockSnapshot[]> {
  const quotes = await fetchQuotes(TRACKED_STOCKS.map((stock) => stock.ticker));
  const snapshots: StockSnapshot[] = [];
  let chartFailures = 0;
  for (const stock of TRACKED_STOCKS) {
    const quote = quotes[stock.ticker];
    if (!quote) continue;
    let charts: StockCharts = { intraday: [], daily: [] };
    try {
      charts = await fetchCharts(stock.ticker);
    } catch (error) {
      chartFailures += 1;
      console.error(`Chart failed for ${stock.ticker}:`, error);
    }
    snapshots.push(buildStock(stock, quote, charts));
    await sleep(REQUEST_GAP_MS);
  }
  if (snapshots.length === 0) {
    throw new Error("Yahoo Finance returned no stock quotes");
  }
  if (chartFailures > snapshots.length / 2) {
    throw new Error("Yahoo Finance rejected most chart requests");
  }
  return snapshots;
}

export const getStockSnapshots = unstable_cache(loadSnapshots, ["stock-snapshots"], {
  revalidate: CACHE_TTL_SECONDS,
});

const INDIAN_SUFFIX = /\.(NS|BO)$/;

const REFERENCE_INDIAN =
  TRACKED_STOCKS.find((stock) => INDIAN_SUFFIX.test(stock.ticker)) ?? TRACKED_STOCKS[0];

const REFERENCE_US =
  TRACKED_STOCKS.find((stock) => !INDIAN_SUFFIX.test(stock.ticker)) ?? TRACKED_STOCKS[0];

async function loadSingleSnapshot(ticker: string): Promise<StockSnapshot | null> {
  const [quote] = await yahooFinance.quote([ticker]);
  if (!quote) return null;
  const { regularMarketPrice, regularMarketChange, regularMarketChangePercent } = quote;
  if (
    !isNumber(regularMarketPrice) ||
    !isNumber(regularMarketChange) ||
    !isNumber(regularMarketChangePercent)
  ) {
    return null;
  }
  const reference = INDIAN_SUFFIX.test(ticker) ? REFERENCE_INDIAN : REFERENCE_US;
  const stock: TrackedStock = {
    ...reference,
    ticker,
    name: quote.longName ?? quote.shortName ?? ticker,
  };
  const charts = await fetchCharts(ticker);
  return {
    ...buildStock(
      stock,
      {
        price: regularMarketPrice,
        change: regularMarketChange,
        changePercent: regularMarketChangePercent,
      },
      charts,
    ),
    stats: readStats(quote),
  };
}

export const getSingleSnapshot = unstable_cache(loadSingleSnapshot, ["single-snapshot"], {
  revalidate: CACHE_TTL_SECONDS,
});