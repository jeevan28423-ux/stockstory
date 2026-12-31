import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ \u2014 StockStory",
  description:
    "How StockStory gets its prices and news, how the reasons for stock moves are picked, and what the site does and does not do.",
};

const FAQS = [
  {
    q: "Where does the data come from?",
    a: "Prices and charts come from Yahoo Finance. Headlines come from Google News. StockStory only collects and arranges them, it does not create the data.",
  },
  {
    q: "How often is it updated?",
    a: "Prices, charts and news are refreshed about every 20 minutes. Prices can be delayed, so treat them as a guide and not a live trading feed.",
  },
  {
    q: "How is the reason for a move chosen?",
    a: "For each stock, StockStory looks at its most recent headlines, scores their tone as bullish, bearish or neutral, and shows the most relevant one. It is a quick, automatic match.",
  },
  {
    q: "Are the reasons always correct?",
    a: "No. A headline that appears near a price move may not be what caused it. Reasons are approximations meant to point you to the news worth reading, not confirmed causes.",
  },
  {
    q: "Can I buy or sell stocks here?",
    a: "No. StockStory is an information tool only. There is no trading, no wallet and no orders.",
  },
  {
    q: "Which stocks are covered?",
    a: "A set of popular Indian (NSE) and US companies across IT, banking, auto, pharma, energy and US tech. You can also search for other US stocks and NSE or BSE tickers, such as AMD or ITC.NS.",
  },
  {
    q: "Where is my watchlist saved?",
    a: "Only in your own browser. There are no accounts, and nothing is sent to a server. Clearing your browser data or switching devices will empty it.",
  },
  {
    q: "Why does the page sometimes say sample data?",
    a: "If the live data source is busy or blocks a request, StockStory shows saved sample data so the page never breaks. Live data returns on its own after a short while.",
  },
  {
    q: "Is this financial advice?",
    a: "No. Nothing on this site is financial advice. Do your own research or speak to a licensed adviser before making any investment decision.",
  },
];

export default function FaqPage() {
  return (
    <section className="section faq">
      <p className="hero-eyebrow">FAQ</p>
      <h1 className="faq-title">Questions, answered.</h1>
      <p className="faq-intro">
        What StockStory does, where the numbers come from, and what to keep in
        mind when reading them.
      </p>

      <div className="faq-list">
        {FAQS.map((item) => (
          <details key={item.q} className="faq-item">
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>

      <Link href="/" className="faq-back">
        &larr; Back to all stocks
      </Link>
    </section>
  );
}