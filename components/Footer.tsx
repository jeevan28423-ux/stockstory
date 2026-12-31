import Image from "next/image";
import Link from "next/link";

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
    <footer className="site-footer">
      <div className="sf-grid">
        <div className="sf-col">
          <div className="sf-brand">
            <Image
              src="/logo-mark.png"
              alt=""
              width={154}
              height={120}
              className="sf-logo"
            />
            <span className="sf-name">
              Stock<span>Story</span>
            </span>
          </div>
          <p className="sf-tagline">
            See how Indian and US stocks moved, and the news that explains why.
          </p>
          <span className="sf-status">
            <span className="sf-dot" />
            Prices refresh every ~20 min
          </span>
        </div>
        <div className="sf-col">
          <h4 className="sf-heading">Explore</h4>
          <ul className="sf-links">
            {EXPLORE.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="sf-col">
          <h4 className="sf-heading">Quick look</h4>
          <div className="sf-chips">
            {QUICK.map((item) => (
              <Link key={item.href} href={item.href} className="sf-chip">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="sf-col">
          <h4 className="sf-heading">About the data</h4>
          <ul className="sf-links sf-plain">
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
      <div className="sf-disclaimer">
        <strong>Disclaimer:</strong> StockStory is an information tool only. The
        reasons shown for price moves are picked automatically from recent
        headlines, so they are approximations, not confirmed causes. Nothing
        here is financial advice, and you cannot buy or sell anything on this
        site. Data may be delayed or incomplete.
      </div>
      <div className="sf-bottom">
        <p>
          &copy; {year} StockStory. Developed by Jeevan A. All rights reserved.
        </p>
        <a href="#top" className="sf-top">
          Back to top &uarr;
        </a>
      </div>
    </footer>
  );
}