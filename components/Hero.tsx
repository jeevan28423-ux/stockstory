import Link from "next/link";
import { CATEGORIES, TRACKED_STOCKS } from "@/lib/constants";
import HeroBackdrop from "./HeroBackdrop";

const QUICK = [
  { label: "TCS", ticker: "TCS.NS" },
  { label: "Reliance", ticker: "RELIANCE.NS" },
  { label: "HDFC Bank", ticker: "HDFCBANK.NS" },
  { label: "Apple", ticker: "AAPL" },
  { label: "Nvidia", ticker: "NVDA" },
];

export default function Hero() {
  const sectors = CATEGORIES.length - 1;

  return (
    <section className="hero">
      <HeroBackdrop />
      <p className="hero-eyebrow">Indian + US markets</p>

      <h1 className="hero-title">
        See how stocks moved.
        <br />
        <span>Understand why.</span>
      </h1>

      <p className="hero-sub">
        Live prices, simple charts and the news behind every move, all in one
        calm place.
      </p>

      <div className="hero-links">
        <span className="hero-try">Try</span>
        {QUICK.map((item) => (
          <Link
            key={item.ticker}
            href={`/?ticker=${encodeURIComponent(item.ticker)}`}
            className="hero-link"
          >
            {item.label}
          </Link>
        ))}
      </div>

      <p className="hero-meta">
        {TRACKED_STOCKS.length} stocks &middot; {sectors} sectors &middot; 2 markets
      </p>
    </section>
  );
}