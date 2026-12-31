import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "How StockStory tracks stock moves and shows the news behind them.",
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="about">
        <h1 className="about-title">About StockStory</h1>
        <p>
          StockStory answers one question for Indian and US stocks: what moved,
          and why. It shows price changes on simple charts and pairs them with
          the news published around the same time.
        </p>

        <h2>What you can see</h2>
        <ul>
          <li>Live prices and daily change for popular Indian (NSE) and US stocks.</li>
          <li>Charts for 1 day, 1 week, 1 month and 1 year.</li>
          <li>Key numbers for each stock: day range, 52-week range, volume and market cap.</li>
          <li>Market news, split into stories that pushed prices up or down.</li>
        </ul>

        <h2>How the reasons are picked</h2>
        <p>
          StockStory reads recent headlines and scores each one as positive,
          negative or neutral. The headline with the strongest match for a stock
          is shown as its reason. This is done automatically, so a reason is an
          approximation of what the news suggests, not a confirmed cause of the
          move.
        </p>

        <h2>What StockStory does not do</h2>
        <ul>
          <li>It does not let you buy, sell or trade anything.</li>
          <li>It does not give financial advice or recommendations.</li>
          <li>It does not hold money, accounts or portfolios.</li>
        </ul>

        <h2>Where the data comes from</h2>
        <p>
          Prices and charts come from Yahoo Finance. Headlines come from Google
          News. Prices refresh about every 20 minutes, so they can be delayed,
          and some data may be incomplete.
        </p>

        <p>
          Have a question? Read the <Link href="/faq">FAQ</Link> or{" "}
          <Link href="/">go back to the stocks</Link>.
        </p>
      </div>
    </section>
  );
}