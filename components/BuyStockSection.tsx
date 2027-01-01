"use client";

import { useState } from "react";

type Broker = { name: string; url: string };
type Region = "india" | "us";

const BROKERS: Record<Region, Broker[]> = {
  india: [
    { name: "Angel One", url: "https://www.angelone.in" },
    { name: "Groww", url: "https://groww.in" },
    { name: "ICICI Direct", url: "https://www.icicidirect.com" },
    { name: "Upstox", url: "https://upstox.com" },
    { name: "Zerodha", url: "https://zerodha.com" },
  ],
  us: [
    { name: "Charles Schwab", url: "https://www.schwab.com" },
    { name: "E*TRADE", url: "https://us.etrade.com" },
    { name: "Fidelity", url: "https://www.fidelity.com" },
    { name: "Interactive Brokers", url: "https://www.interactivebrokers.com" },
    { name: "Robinhood", url: "https://robinhood.com" },
  ],
};

const TABS: { id: Region; label: string }[] = [
  { id: "india", label: "India" },
  { id: "us", label: "US" },
];

export default function BuyStockSection() {
  const [region, setRegion] = useState<Region>("india");

  return (
    <section className="bk" aria-label="Websites where you can buy stocks">
      <div className="bk-intro">
        <h3 className="bk-title">Want to buy stock?</h3>
        <p className="bk-sub">
          StockStory only tracks moves and explains them. To buy, pick a platform
          below. It opens in a new tab on the platform&apos;s own website.
        </p>
      </div>
      <div className="bk-body">
        <div className="bk-tabs" role="group" aria-label="Region">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={region === tab.id ? "bk-tab active" : "bk-tab"}
              aria-pressed={region === tab.id}
              onClick={() => setRegion(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <ul className="bk-list">
          {BROKERS[region].map((broker) => (
            <li key={broker.name}>
              <a
                className="bk-card"
                href={broker.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="bk-avatar" aria-hidden="true">
                  {broker.name.charAt(0)}
                </span>
                <span className="bk-name">{broker.name}</span>
                <span className="bk-out" aria-hidden="true">{"\u2197"}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="bk-note">
          Listed alphabetically, not ranked. Not affiliated with these companies
          and not a recommendation.
        </p>
      </div>
    </section>
  );
}