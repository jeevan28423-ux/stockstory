import Link from "next/link";
import { formatRelativeTime } from "@/lib/format";
import type { NewsArticle, Sentiment } from "@/lib/types";

const TONES: Record<Sentiment, { tone: string; word: string }> = {
  Positive: { tone: "up", word: "Bullish" },
  Negative: { tone: "down", word: "Bearish" },
  Neutral: { tone: "flat", word: "Neutral" },
};

function shortSymbol(ticker: string) {
  return ticker.replace(/\.(NS|BO)$/, "");
}

export default function NewsItem({ article }: { article: NewsArticle }) {
  const { tone, word } = TONES[article.sentiment];

  return (
    <article className={`ni-card ${tone}`}>
      <a
        className="ni-title"
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {article.title}
      </a>
      <div className="ni-meta">
        <Link
          href={`/?ticker=${encodeURIComponent(article.ticker)}`}
          className="ni-chip"
        >
          {shortSymbol(article.ticker)}
        </Link>
        <span className={`ni-sent ${tone}`}>
          <span className="ni-dot" />
          {word}
        </span>
        <span className="ni-sep">{"\u00B7"}</span>
        <span>{article.source}</span>
        <span className="ni-sep">{"\u00B7"}</span>
        <time dateTime={article.publishedAt} suppressHydrationWarning>
          {formatRelativeTime(article.publishedAt)}
        </time>
      </div>
    </article>
  );
}