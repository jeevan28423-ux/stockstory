import Image from "next/image";
import Link from "next/link";
import BuyStockSection from "./BuyStockSection";
import MarketPulse from "./MarketPulse";

const EXPLORE = [
  { label: "Popular stocks", href: "/" },
  { label: "My watchlist", href: "/watchlist" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
];

const QUICK = [
  { label: "TCS", href: "/?ticker=TCS.NS" },
  { label: "Reliance", href: "/?ticker=RELIANCE.NS" },
  { label: "HDFC Bank", href: "/?ticker=HDFCBANK.NS" },
  { label: "Apple", href: "/?ticker=AAPL" },
  { label: "Nvidia", href: "/?ticker=NVDA" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ft">
      <div className="ft-inner">
        <BuyStockSection />
        <div className="ft-main">
          <div className="ft-brand">
            <div className="ft-brandrow">
              <Image
                src="/logo-mark.png"
                alt=""
                width={154}
                height={120}
                className="ft-logo"
              />
              <span className="ft-name">
                Stock<span>Story</span>
              </span>
            </div>
            <p className="ft-tagline">
              See how Indian and US stocks moved, and the news that explains why.
            </p>
            <MarketPulse variant="footer" />
          </div>
          <div className="ft-cols">
            <div>
              <h4 className="ft-heading">Explore</h4>
              <ul className="ft-links">
                {EXPLORE.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="ft-heading">Quick look</h4>
              <div className="ft-chips">
                {QUICK.map((item) => (
                  <Link key={item.href} href={item.href} className="ft-chip">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="ft-heading">About the data</h4>
              <ul className="ft-links ft-plain">
                <li>
                  Prices from{" "}
                  <a href="https://finance.yahoo.com" target="_blank" rel="noopener noreferrer">
                    Yahoo Finance
                  </a>
                </li>
                <li>
                  Headlines from{" "}
                  <a href="https://news.google.com" target="_blank" rel="noopener noreferrer">
                    Google News
                  </a>
                </li>
                <li>Refreshed about every 20 minutes</li>
              </ul>
            </div>
          </div>
        </div>
        <p className="ft-disclaimer">
          <strong>For information only. Not investment advice.</strong> Reasons
          shown for price moves are picked automatically from recent headlines,
          so they are approximations, not confirmed causes. You cannot buy or
          sell anything on this site, and data may be delayed or incomplete.
        </p>
        <div className="ft-bottom">
          <p>
            &copy; {year} StockStory. Developed by Jeevan A. All rights reserved.
          </p>
          <a href="#top" className="ft-top">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}