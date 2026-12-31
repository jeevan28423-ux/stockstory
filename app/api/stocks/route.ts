import { NextResponse, type NextRequest } from "next/server";
import { getStockByTicker, getStocks } from "@/lib/stocks";
import type { StocksResponse } from "@/lib/types";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const ticker = request.nextUrl.searchParams.get("ticker");

  if (ticker) {
    const stock = await getStockByTicker(ticker);
    const body: StocksResponse = {
      source: "live",
      updatedAt: new Date().toISOString(),
      stocks: stock ? [stock] : [],
    };
    return NextResponse.json(body);
  }

  return NextResponse.json(await getStocks());
}