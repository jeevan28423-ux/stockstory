import { getNewsArticles } from "@/lib/news";
import type { NewsResponse } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  try {
    const { source, articles } = await getNewsArticles();

    const body: NewsResponse = {
      source,
      updatedAt: new Date().toISOString(),
      articles,
    };

    return Response.json(body);
  } catch (error) {
    console.error("News route failed:", error);

    return Response.json(
      { error: "Could not load news right now." },
      { status: 500 },
    );
  }
}