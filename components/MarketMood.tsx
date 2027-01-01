import Link from "next/link";
import { getBuzz, getMood } from "@/lib/overview";
import type { NewsArticle } from "@/lib/types";

export default function MarketMood({ articles }: { articles: NewsArticle[] }) {
  const mood = getMood(articles);
  if (mood.total === 0) return null;
  const buzz = getBuzz(articles);

  return (
    <div className="nm-card">
      <div className="nm-head">
        <span className="nm-label">Market mood</span>
        <span className="nm-verdict">{mood.label}</span>
      </div>
      <div className="nm-bar" aria-hidden="true">
        <span className="nm-up" style={{ width: `${mood.bullish}%` }} />
        <span className="nm-flat" style={{ width: `${mood.neutral}%` }} />
        <span className="nm-down" style={{ width: `${mood.bearish}%` }} />
      </div>
      <p className="nm-legend">
        <span className="up">{mood.bullish}% bullish</span>
        <span>{mood.neutral}% neutral</span>
        <span className="down">{mood.bearish}% bearish</span>
      </p>
      {buzz.length > 0 && (
        <div className="nm-buzz">
          <span className="nm-label">Most talked about</span>
          <div className="nm-chips">
            {buzz.map((item) => (
              <Link
                key={item.ticker}
                href={`/?ticker=${encodeURIComponent(item.ticker)}`}
                className="nm-chip"
              >
                {item.name}
                <span>{item.count}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}