"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatPercent, getDirection } from "@/lib/format";

type Item = {
  ticker: string;
  change: number;
};

type Props = {
  items: Item[];
};

function shortSymbol(ticker: string) {
  return ticker.replace(/\.(NS|BO)$/, "");
}

function arrowFor(direction: string) {
  if (direction === "up") return "\u25B2";
  if (direction === "down") return "\u25BC";
  return "\u2013";
}

function Items({ items, hidden }: Props & { hidden?: boolean }) {
  return (
    <ul className="tt-list" aria-hidden={hidden || undefined}>
      {items.map((item) => {
        const direction = getDirection(item.change);
        return (
          <li key={item.ticker} className="tt-item">
            <Link
              href={`/?ticker=${encodeURIComponent(item.ticker)}`}
              tabIndex={hidden ? -1 : undefined}
            >
              <span className="tt-symbol">{shortSymbol(item.ticker)}</span>
              <span className={`tt-change ${direction}`}>
                {arrowFor(direction)} {formatPercent(item.change)}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function TickerTape({ items }: Props) {
  const barRef = useRef<HTMLDivElement>(null);
  const empty = items.length === 0;

  useEffect(() => {
    const bar = barRef.current;
    if (empty || !bar) return;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      bar.classList.toggle("tt-paused", !entry.isIntersecting);
    });
    observer.observe(bar);
    return () => observer.disconnect();
  }, [empty]);

  if (empty) return null;

  return (
    <div ref={barRef} className="tt-bar" role="region" aria-label="Live market ticker">
      <div className="tt-track">
        <Items items={items} />
        <Items items={items} hidden />
      </div>
    </div>
  );
}