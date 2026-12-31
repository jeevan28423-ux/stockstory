import type { StockReason } from "@/lib/types";

export default function ReasonPill({ reason }: { reason: StockReason | null }) {
  if (!reason) {
    return <span className="reason-pill reason-empty">Reason unavailable</span>;
  }

  return (
    <a
      className="reason-pill"
      href={reason.url}
      target="_blank"
      rel="noopener noreferrer"
      title={reason.text}
    >
      {reason.text}
    </a>
  );
}