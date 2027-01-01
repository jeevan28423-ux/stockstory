"use client";

import { useMemo, useState } from "react";
import { DEFAULT_NEWS_FILTER, NEWS_FILTERS } from "@/lib/constants";
import type { DataSource, NewsArticle, NewsFilter, Sentiment } from "@/lib/types";
import NewsItem from "./NewsItem";
import PillGroup from "./PillGroup";

const PAGE_SIZE = 20;
const DAY_MS = 24 * 60 * 60 * 1000;
const ZONE = "Asia/Kolkata";

const DAY_KEY = new Intl.DateTimeFormat("en-CA", { timeZone: ZONE });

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

type Group = { label: string; items: NewsArticle[] };

function dayLabel(publishedAt: string, todayKey: string, yesterdayKey: string) {
  const key = DAY_KEY.format(new Date(publishedAt));
  if (key === todayKey) return "Today";
  if (key === yesterdayKey) return "Yesterday";
  return "Earlier";
}

function groupByDay(articles: NewsArticle[], now: number): Group[] {
  const todayKey = DAY_KEY.format(new Date(now));
  const yesterdayKey = DAY_KEY.format(new Date(now - DAY_MS));
  const groups: Group[] = [];
  for (const article of articles) {
    const label = dayLabel(article.publishedAt, todayKey, yesterdayKey);
    const last = groups[groups.length - 1];
    if (last && last.label === label) {
      last.items.push(article);
    } else {
      groups.push({ label, items: [article] });
    }
  }
  return groups;
}

export default function NewsFeed({ articles, source }: Props) {
  const [filter, setFilter] = useState<NewsFilter>(DEFAULT_NEWS_FILTER);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [now] = useState(() => Date.now());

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
  const groups = groupByDay(shown, now);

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
      <div key={filter} className="nf-list">
        {shown.length === 0 ? (
          <p className="news-empty">No headlines in this category right now.</p>
        ) : (
          groups.map((group) => (
            <section key={group.label} className="nf-group">
              <h3 className="nf-day">{group.label}</h3>
              <div className="nf-items">
                {group.items.map((article) => (
                  <NewsItem key={`${article.ticker}|${article.id}`} article={article} />
                ))}
              </div>
            </section>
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