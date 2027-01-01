import type { StockReason } from "@/lib/types";

export default function ReasonPill({ reason }: { reason: StockReason | null }) {
  if (!reason) {
    return <span className="reason-pill reason-empty">Reason unavailable</span>;
  }
  return (
    <a
      className="reason-pill rp2"
      href={reason.url}
      target="_blank"
      rel="noopener noreferrer"
      title={reason.text}
    >
      <span className="rp-tag">Why</span>
      <span className="rp-text">{reason.text}</span>
      <span className="rp-arrow" aria-hidden="true">{"\u2197"}</span>
    </a>
  );
}