"use client";

import Link from "next/link";
import { useState } from "react";
import KeyStats from "@/components/KeyStats";
import NewsItem from "@/components/NewsItem";
import Peers from "@/components/Peers";
import PillGroup from "@/components/PillGroup";
import StockCard from "@/components/StockCard";
import { DEFAULT_TIMEFRAME, TIMEFRAMES } from "@/lib/constants";
import type { NewsArticle, Stock, Timeframe } from "@/lib/types";

const PAGE_SIZE = 10;

type GroupProps = {
  title: string;
  articles: NewsArticle[];
};

function NewsGroup({ title, articles }: GroupProps) {
  const [visible, setVisible] = useState(PAGE_SIZE);
  if (articles.length === 0) return null;
  return (
    <div className="news-group">
      <h3 className="news-subtitle">{title}</h3>
      <div className="news-list">
        {articles.slice(0, visible).map((article) => (
          <NewsItem key={`${article.ticker}|${article.id}`} article={article} />
        ))}
      </div>
      {articles.length > visible && (
        <div className="more-row">
          <button
            type="button"
            className="chip"
            onClick={() => setVisible((count) => count + PAGE_SIZE)}
          >
            Show more
          </button>
        </div>
      )}
    </div>
  );
}

type Props = {
  stock: Stock;
  latest: NewsArticle[];
  earlier: NewsArticle[];
  peers: Stock[];
};

export default function StockDetail({ stock, latest, earlier, peers }: Props) {
  const [timeframe, setTimeframe] = useState<Timeframe>(DEFAULT_TIMEFRAME);
  const hasNews = latest.length + earlier.length > 0;

  return (
    <>
      <div className="detail-top">
        <Link href="/" className="back-link">
          &larr; Back to all stocks
        </Link>
        <PillGroup
          label="Timeframe"
          options={TIMEFRAMES}
          value={timeframe}
          onChange={setTimeframe}
        />
      </div>

      <div className="stock-detail">
        <StockCard stock={stock} timeframe={timeframe} />
        <KeyStats stock={stock} />
      </div>

      <h2 className="section-title detail-news-title">
        News about {stock.name}
      </h2>

      {hasNews ? (
        <>
          <NewsGroup title="Latest (past 7 days)" articles={latest} />
          <NewsGroup title="Earlier" articles={earlier} />
        </>
      ) : (
        <p className="news-empty">
          No news found for {stock.name} right now. Try again in a few minutes.
        </p>
      )}

      <Peers category={stock.category} stocks={peers} />
    </>
  );
}