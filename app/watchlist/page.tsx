import { Suspense } from "react";
import WatchlistView from "@/components/WatchlistView";
import { getStocks } from "@/lib/stocks";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function WatchlistSection() {
  const { stocks, source } = await getStocks();
  return <WatchlistView stocks={stocks} source={source} />;
}

export default function WatchlistPage() {
  return (
    <section className="section">
      <h2 className="section-title">Watchlist</h2>
      <Suspense fallback={<p className="muted">Loading watchlist…</p>}>
        <WatchlistSection />
      </Suspense>
    </section>
  );
}