"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="state-page">
      <h1>Something went wrong</h1>
      <p>
        We couldn&apos;t load this page. Market data providers are sometimes busy,
        so trying again in a moment usually works.
      </p>
      <button type="button" className="chip" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}