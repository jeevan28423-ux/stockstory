import type {
  CategoryId,
  NewsFilter,
  SortMode,
  Stock,
  StockCategoryId,
  Timeframe,
} from "./types";

export type TrackedStock = Pick<
  Stock,
  "ticker" | "name" | "market" | "category" | "currency"
> & {
  popular: boolean;
};

export type TimeframeConfig = {
  id: Timeframe;
  label: string;
  days: number;
  interval: "5m" | "1h" | "1d" | "1wk";
};

export const CACHE_TTL_SECONDS = 1200;

export const DEFAULT_TIMEFRAME: Timeframe = "1D";
export const DEFAULT_CATEGORY: CategoryId = "all";
export const DEFAULT_SORT: SortMode = "popular";
export const DEFAULT_NEWS_FILTER: NewsFilter = "all";

export const TIMEFRAMES: TimeframeConfig[] = [
  { id: "1D", label: "1D", days: 1, interval: "5m" },
  { id: "1W", label: "1W", days: 7, interval: "1h" },
  { id: "1M", label: "1M", days: 30, interval: "1d" },
  { id: "1Y", label: "1Y", days: 365, interval: "1wk" },
];

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "it-tech", label: "IT & Tech" },
  { id: "banking", label: "Banking" },
  { id: "auto", label: "Auto" },
  { id: "pharma", label: "Pharma" },
  { id: "energy", label: "Energy" },
  { id: "us-tech", label: "US Tech" },
];

export const CATEGORY_LABELS: Record<StockCategoryId, string> = {
  "it-tech": "IT & Tech",
  banking: "Banking",
  auto: "Auto",
  pharma: "Pharma",
  energy: "Energy",
  "us-tech": "US Tech",
};

export const SORT_OPTIONS: { id: SortMode; label: string }[] = [
  { id: "popular", label: "Popular" },
  { id: "gainers", label: "Top Gainers ↑" },
  { id: "losers", label: "Top Losers ↓" },
];

export const NEWS_FILTERS: { id: NewsFilter; label: string }[] = [
  { id: "all", label: "All Market News" },
  { id: "bullish", label: "Why Stocks Rose (Bullish)" },
  { id: "bearish", label: "Why Stocks Fell (Bearish)" },
];

export const TRACKED_STOCKS: TrackedStock[] = [
  { ticker: "TCS.NS", name: "Tata Consultancy Services", market: "NSE", category: "it-tech", currency: "INR", popular: true },
  { ticker: "INFY.NS", name: "Infosys", market: "NSE", category: "it-tech", currency: "INR", popular: false },
  { ticker: "WIPRO.NS", name: "Wipro", market: "NSE", category: "it-tech", currency: "INR", popular: false },
  { ticker: "HCLTECH.NS", name: "HCL Technologies", market: "NSE", category: "it-tech", currency: "INR", popular: false },

  { ticker: "HDFCBANK.NS", name: "HDFC Bank", market: "NSE", category: "banking", currency: "INR", popular: true },
  { ticker: "ICICIBANK.NS", name: "ICICI Bank", market: "NSE", category: "banking", currency: "INR", popular: false },
  { ticker: "SBIN.NS", name: "State Bank of India", market: "NSE", category: "banking", currency: "INR", popular: false },
  { ticker: "KOTAKBANK.NS", name: "Kotak Mahindra Bank", market: "NSE", category: "banking", currency: "INR", popular: false },

  { ticker: "TATAMOTORS.NS", name: "Tata Motors", market: "NSE", category: "auto", currency: "INR", popular: false },
  { ticker: "MARUTI.NS", name: "Maruti Suzuki India", market: "NSE", category: "auto", currency: "INR", popular: false },
  { ticker: "M&M.NS", name: "Mahindra & Mahindra", market: "NSE", category: "auto", currency: "INR", popular: false },
  { ticker: "BAJAJ-AUTO.NS", name: "Bajaj Auto", market: "NSE", category: "auto", currency: "INR", popular: false },

  { ticker: "SUNPHARMA.NS", name: "Sun Pharmaceutical", market: "NSE", category: "pharma", currency: "INR", popular: false },
  { ticker: "DRREDDY.NS", name: "Dr. Reddy's Laboratories", market: "NSE", category: "pharma", currency: "INR", popular: false },
  { ticker: "CIPLA.NS", name: "Cipla", market: "NSE", category: "pharma", currency: "INR", popular: false },

  { ticker: "RELIANCE.NS", name: "Reliance Industries", market: "NSE", category: "energy", currency: "INR", popular: true },
  { ticker: "ONGC.NS", name: "Oil and Natural Gas Corp", market: "NSE", category: "energy", currency: "INR", popular: false },
  { ticker: "NTPC.NS", name: "NTPC", market: "NSE", category: "energy", currency: "INR", popular: false },
  { ticker: "COALINDIA.NS", name: "Coal India", market: "NSE", category: "energy", currency: "INR", popular: false },

  { ticker: "AAPL", name: "Apple", market: "US", category: "us-tech", currency: "USD", popular: true },
  { ticker: "MSFT", name: "Microsoft", market: "US", category: "us-tech", currency: "USD", popular: false },
  { ticker: "NVDA", name: "NVIDIA", market: "US", category: "us-tech", currency: "USD", popular: true },
  { ticker: "GOOGL", name: "Alphabet", market: "US", category: "us-tech", currency: "USD", popular: false },
  { ticker: "AMZN", name: "Amazon", market: "US", category: "us-tech", currency: "USD", popular: false },
  { ticker: "META", name: "Meta Platforms", market: "US", category: "us-tech", currency: "USD", popular: false },
];