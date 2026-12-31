import mockStocks from "@/data/mock-stocks.json";
import { getNewsArticles, getNewsForStock } from "@/lib/news";
import { attachReasons } from "@/lib/reason";
import type { Stock, StocksResponse } from "@/lib/types";
import { getSingleSnapshot, getStockSnapshots } from "@/lib/yahoo";

const SUPPORTED_TICKER = /^[A-Z0-9^-]{1,12}(\.(NS|BO))?$/;

function loadMockStocks(): Stock[] {
  const raw = mockStocks as unknown;
  if (Array.isArray(raw)) return raw as Stock[];
  return (raw as { stocks: Stock[] }).stocks;
}

export async function getStocks(): Promise<StocksResponse> {
  try {
    const [snapshots, news] = await Promise.all([
      getStockSnapshots(),
      getNewsArticles(),
    ]);
    return {
      source: "live",
      updatedAt: new Date().toISOString(),
      stocks: attachReasons(
        snapshots.map((snapshot) => ({ ...snapshot, reason: null })),
        news.articles,
      ),
    };
  } catch {
    return {
      source: "mock",
      updatedAt: new Date().toISOString(),
      stocks: loadMockStocks(),
    };
  }
}

export async function getStockByTicker(input: string): Promise<Stock | null> {
  const ticker = input.trim().toUpperCase();
  if (!SUPPORTED_TICKER.test(ticker)) return null;

  try {
    const snapshot = await getSingleSnapshot(ticker);
    if (!snapshot) return null;
    const articles = await getNewsForStock(snapshot);
    const [stock] = attachReasons([{ ...snapshot, reason: null }], articles);
    return stock;
  } catch {
    return null;
  }
}