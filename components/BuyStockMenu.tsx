"use client";

import { useEffect, useRef, useState } from "react";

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

export default function BuyStockMenu() {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<Region>("india");
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="bs-wrap" ref={wrapRef}>
      <button
        type="button"
        className="bs-btn"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="bs-long">Want to buy stock?</span>
        <span className="bs-short">Buy</span>
      </button>
      {open && (
        <div className="bs-panel" role="region" aria-label="Websites where you can buy stocks">
          <div className="bs-head">
            <span className="bs-title">Popular platforms</span>
            <div className="bs-tabs" role="group" aria-label="Region">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={region === tab.id ? "bs-tab active" : "bs-tab"}
                  aria-pressed={region === tab.id}
                  onClick={() => setRegion(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <ul className="bs-list">
            {BROKERS[region].map((broker) => (
              <li key={broker.name}>
                <a
                  className="bs-item"
                  href={broker.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="bs-name">{broker.name}</span>
                  <span className="bs-out" aria-hidden="true">{"\u2197"}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="bs-foot">
            Listed alphabetically, not ranked. StockStory does not sell stocks and
            is not affiliated with these sites. Links open their own websites.
          </p>
        </div>
      )}
    </div>
  );
}