"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWatchlist } from "@/hooks/useWatchlist";

export default function WatchlistLink() {
  const pathname = usePathname();
  const { tickers } = useWatchlist();
  const active = pathname === "/watchlist";

  return (
    <Link
      href="/watchlist"
      className={active ? "watchlist-btn active" : "watchlist-btn"}
      aria-current={active ? "page" : undefined}
    >
      <span className="watchlist-star" aria-hidden="true">&#9733;</span>
      Watchlist
      {tickers.length > 0 && (
        <span className="watchlist-count">{tickers.length}</span>
      )}
    </Link>
  );
}