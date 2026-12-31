import YahooFinance from "yahoo-finance2";
import { unstable_cache } from "next/cache";
import { CACHE_TTL_SECONDS } from "./constants";

const yahooFinance = new YahooFinance();

export type IndexQuote = {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
};

const INDICES = [
  { symbol: "^BSESN", name: "Sensex" },
  { symbol: "^NSEI", name: "Nifty 50" },
  { symbol: "^GSPC", name: "S&P 500" },
  { symbol: "^IXIC", name: "Nasdaq" },
];

async function loadIndices(): Promise<IndexQuote[]> {
  const quotes = await yahooFinance.quote(INDICES.map((index) => index.symbol));
  const result: IndexQuote[] = [];

  for (const index of INDICES) {
    const quote = quotes.find((item) => item.symbol === index.symbol);
    if (!quote) continue;
    const price = quote.regularMarketPrice;
    const changePercent = quote.regularMarketChangePercent;
    if (typeof price !== "number" || typeof changePercent !== "number") continue;
    result.push({ symbol: index.symbol, name: index.name, price, changePercent });
  }

  if (result.length === 0) {
    throw new Error("No index quotes returned");
  }
  return result;
}

const cachedIndices = unstable_cache(loadIndices, ["market-indices"], {
  revalidate: CACHE_TTL_SECONDS,
});

export async function getIndices(): Promise<IndexQuote[]> {
  try {
    return await cachedIndices();
  } catch {
    return [];
  }
}