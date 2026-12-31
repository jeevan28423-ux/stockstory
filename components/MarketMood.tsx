import Link from "next/link";
import { getBuzz, getMood } from "@/lib/overview";
import type { NewsArticle } from "@/lib/types";

export default function MarketMood({ articles }: { articles: NewsArticle[] }) {
  const mood = getMood(articles);
  if (mood.total === 0) return null;
  const buzz = getBuzz(articles);

  return (
    <div className="ov-mood">
      <div className="ov-mood-head">
        <span className="ov-label">Market mood</span>
        <span className="ov-mood-text">{mood.label}</span>
      </div>

      <div className="ov-mood-bar" aria-hidden="true">
        <span className="ov-fill-up" style={{ width: `${mood.bullish}%` }} />
        <span className="ov-fill-neutral" style={{ width: `${mood.neutral}%` }} />
        <span className="ov-fill-down" style={{ width: `${mood.bearish}%` }} />
      </div>

      <p className="ov-mood-legend">
        <span className="ov-up">{mood.bullish}% bullish</span>
        <span>{mood.neutral}% neutral</span>
        <span className="ov-down">{mood.bearish}% bearish</span>
      </p>

      {buzz.length > 0 && (
        <div className="ov-buzz">
          <span className="ov-label">Most talked about</span>
          <div className="ov-buzz-list">
            {buzz.map((item) => (
              <Link
                key={item.ticker}
                href={`/?ticker=${encodeURIComponent(item.ticker)}`}
                className="ov-buzz-item"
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