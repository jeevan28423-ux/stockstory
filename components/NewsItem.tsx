import { formatRelativeTime } from "@/lib/format";
import type { NewsArticle } from "@/lib/types";
import SentimentBadge from "./SentimentBadge";

export default function NewsItem({ article }: { article: NewsArticle }) {
  return (
    <article className="news-item">
      <div className="news-meta">
        <span className="ticker-tag">[{article.ticker}]</span>
        <SentimentBadge sentiment={article.sentiment} />
        <span>{article.source}</span>
        <span>·</span>
        <time dateTime={article.publishedAt} suppressHydrationWarning>
          {formatRelativeTime(article.publishedAt)}
        </time>
      </div>
      <a
        className="news-title"
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {article.title}
      </a>
    </article>
  );
}