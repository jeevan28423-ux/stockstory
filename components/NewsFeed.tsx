"use client";

import { useMemo, useState } from "react";
import { DEFAULT_NEWS_FILTER, NEWS_FILTERS } from "@/lib/constants";
import type { DataSource, NewsArticle, NewsFilter, Sentiment } from "@/lib/types";
import NewsItem from "./NewsItem";
import PillGroup from "./PillGroup";

const PAGE_SIZE = 20;

const FILTER_SENTIMENT: Record<NewsFilter, Sentiment | null> = {
  all: null,
  bullish: "Positive",
  bearish: "Negative",
};

const TONES: Partial<Record<NewsFilter, "up" | "down">> = {
  bullish: "up",
  bearish: "down",
};

const ARROWS: Partial<Record<NewsFilter, string>> = {
  bullish: " \u2191",
  bearish: " \u2193",
};

type Props = {
  articles: NewsArticle[];
  source: DataSource;
};

export default function NewsFeed({ articles, source }: Props) {
  const [filter, setFilter] = useState<NewsFilter>(DEFAULT_NEWS_FILTER);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const newestFirst = useMemo(
    () =>
      [...articles].sort(
        (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
      ),
    [articles],
  );

  const counts: Record<NewsFilter, number> = useMemo(
    () => ({
      all: newestFirst.length,
      bullish: newestFirst.filter((article) => article.sentiment === "Positive").length,
      bearish: newestFirst.filter((article) => article.sentiment === "Negative").length,
    }),
    [newestFirst],
  );

  const options = NEWS_FILTERS.map((option) => ({
    id: option.id as NewsFilter,
    label: `${option.label}${ARROWS[option.id as NewsFilter] ?? ""}`,
  }));

  const wanted = FILTER_SENTIMENT[filter];
  const filtered = wanted
    ? newestFirst.filter((article) => article.sentiment === wanted)
    : newestFirst;
  const shown = filtered.slice(0, visible);

  function selectFilter(next: NewsFilter) {
    setFilter(next);
    setVisible(PAGE_SIZE);
  }

  return (
    <div>
      {source === "mock" && (
        <p className="notice news-notice">
          Live news is unavailable right now. Showing saved sample headlines.
        </p>
      )}

      <PillGroup
        label="News filter"
        className="news-pills"
        options={options}
        value={filter}
        onChange={selectFilter}
        counts={counts}
        tones={TONES}
      />

      <div key={filter} className="news-list">
        {shown.length === 0 ? (
          <p className="news-empty">No headlines in this category right now.</p>
        ) : (
          shown.map((article) => (
            <NewsItem key={`${article.ticker}|${article.id}`} article={article} />
          ))
        )}
      </div>

      {filtered.length > visible && (
        <div className="more-row">
          <button
            type="button"
            className="chip"
            onClick={() => setVisible(visible + PAGE_SIZE)}
          >
            Show more
          </button>
        </div>
      )}
    </div>
  );
}