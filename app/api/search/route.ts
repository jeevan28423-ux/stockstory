import YahooFinance from "yahoo-finance2";
import type { SearchResponse, SearchResult } from "@/lib/types";

const yahooFinance = new YahooFinance();

const MAX_RESULTS = 8;
const MAX_QUERY_LENGTH = 40;

export async function GET(request: Request): Promise<Response> {
  const query =
    new URL(request.url).searchParams.get("q")?.trim().slice(0, MAX_QUERY_LENGTH) ?? "";

  if (!query) {
    const empty: SearchResponse = { results: [] };
    return Response.json(empty);
  }

  try {
    const response = await yahooFinance.search(query, {
      quotesCount: MAX_RESULTS,
      newsCount: 0,
    });

    const results: SearchResult[] = response.quotes.flatMap((item) => {
      if (!("isYahooFinance" in item) || !item.isYahooFinance) return [];

      const type = String(item.quoteType);
      if (type !== "EQUITY" && type !== "ETF") return [];

      return [
        {
          symbol: item.symbol,
          name: item.longname ?? item.shortname ?? item.symbol,
          exchange: item.exchDisp ?? item.exchange ?? "",
        },
      ];
    });

    const body: SearchResponse = { results };

    return Response.json(body, {
      headers: { "Cache-Control": "public, s-maxage=1200, stale-while-revalidate=600" },
    });
  } catch (error) {
    console.error("Search route failed:", error);
    const empty: SearchResponse = { results: [] };
    return Response.json(empty);
  }
}