export type Timeframe = "1D" | "1W" | "1M" | "1Y";
export type Market = "NSE" | "BSE" | "US";
export type Currency = "INR" | "USD";
export type StockCategoryId =
  | "it-tech"
  | "banking"
  | "auto"
  | "pharma"
  | "energy"
  | "us-tech";
export type CategoryId = "all" | StockCategoryId;
export type SortMode = "popular" | "gainers" | "losers";
export type NewsFilter = "all" | "bullish" | "bearish";
export type Sentiment = "Positive" | "Negative" | "Neutral";
export type DataSource = "live" | "mock";
export type ChartPoint = {
  time: string;
  close: number;
};
export type Performance = {
  changePercent: number;
  points: ChartPoint[];
};
export type StockReason = {
  text: string;
  url: string;
};
export type StockStats = {
  dayHigh: number | null;
  dayLow: number | null;
  week52High: number | null;
  week52Low: number | null;
  volume: number | null;
  marketCap: number | null;
};
export type Stock = {
  ticker: string;
  name: string;
  market: Market;
  category: StockCategoryId;
  currency: Currency;
  price: number;
  dayChange: number;
  dayChangePercent: number;
  performance: Record<Timeframe, Performance>;
  reason: StockReason | null;
  stats?: StockStats | null;
};
export type NewsArticle = {
  id: string;
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  ticker: string;
  sentiment: Sentiment;
  score: number;
};
export type SearchResult = {
  symbol: string;
  name: string;
  exchange: string;
};
export type StocksResponse = {
  source: DataSource;
  updatedAt: string;
  stocks: Stock[];
};
export type NewsResponse = {
  source: DataSource;
  updatedAt: string;
  articles: NewsArticle[];
};
export type SearchResponse = {
  results: SearchResult[];
};