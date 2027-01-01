"use client";

import { useState } from "react";

type Term = { term: string; text: string; tone?: "up" | "down" };

const TERMS: Term[] = [
  {
    term: "Bullish",
    text: "News or a mood that suggests prices may rise. Shown in green.",
    tone: "up",
  },
  {
    term: "Bearish",
    text: "News or a mood that suggests prices may fall. Shown in red.",
    tone: "down",
  },
  {
    term: "Market cap",
    text: "The total value of a company's shares: share price times the number of shares.",
  },
  {
    term: "P/E ratio",
    text: "Share price divided by yearly earnings per share. It hints at how expensive a stock is compared with its profits.",
  },
  {
    term: "52-week high / low",
    text: "The highest and lowest prices a stock has traded at in the past year.",
  },
  {
    term: "Volume",
    text: "How many shares changed hands in a day. High volume means lots of activity.",
  },
  {
    term: "Sector",
    text: "A group of similar companies, such as banking, pharma or IT.",
  },
  {
    term: "Index",
    text: "A basket of top companies that shows how a market is doing, like Sensex, Nifty 50 or the S&P 500.",
  },
];

export default function Glossary() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const items = needle
    ? TERMS.filter(
        (item) =>
          item.term.toLowerCase().includes(needle) ||
          item.text.toLowerCase().includes(needle),
      )
    : TERMS;

  return (
    <div>
      <input
        type="search"
        className="gl2-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search a term, e.g. cap"
        aria-label="Search stock terms"
      />
      {items.length === 0 ? (
        <p className="news-empty">No matching terms.</p>
      ) : (
        <dl className="gl2-grid">
          {items.map((item) => (
            <div key={item.term} className="gl2-card">
              <dt className="gl2-term">
                {item.term}
                {item.tone && (
                  <span className={`gl2-tag ${item.tone}`}>
                    {item.tone === "up" ? "Up" : "Down"}
                  </span>
                )}
              </dt>
              <dd className="gl2-text">{item.text}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}