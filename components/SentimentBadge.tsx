import type { Sentiment } from "@/lib/types";

const CLASS_NAMES: Record<Sentiment, string> = {
  Positive: "badge badge-positive",
  Negative: "badge badge-negative",
  Neutral: "badge badge-neutral",
};

export default function SentimentBadge({ sentiment }: { sentiment: Sentiment }) {
  return <span className={CLASS_NAMES[sentiment]}>{sentiment}</span>;
}