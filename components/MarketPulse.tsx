"use client";

import { useSyncExternalStore } from "react";

type Market = {
  id: string;
  label: string;
  zone: string;
  open: number;
  close: number;
};

const MARKETS: Market[] = [
  { id: "nse", label: "NSE", zone: "Asia/Kolkata", open: 9 * 60 + 15, close: 15 * 60 + 30 },
  { id: "nyse", label: "NYSE", zone: "America/New_York", open: 9 * 60 + 30, close: 16 * 60 },
];

const REFRESH_MS = 60000;

function isOpen(market: Market) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: market.zone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const read = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const day = read("weekday");
  if (day === "Sat" || day === "Sun") return false;
  const minutes = (Number(read("hour")) % 24) * 60 + Number(read("minute"));
  return minutes >= market.open && minutes < market.close;
}

function getSnapshot() {
  return MARKETS.map((market) => (isOpen(market) ? "1" : "0")).join("");
}

function getServerSnapshot() {
  return "";
}

function subscribe(callback: () => void) {
  const timer = setInterval(callback, REFRESH_MS);
  return () => clearInterval(timer);
}

type Props = {
  variant: "nav" | "footer";
};

export default function MarketPulse({ variant }: Props) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const markets = variant === "nav" ? MARKETS.slice(0, 1) : MARKETS;

  return (
    <div className={`nb-pulse nb-pulse-${variant}`}>
      {markets.map((market, index) => {
        const known = state !== "";
        const open = known && state[index] === "1";
        const status = !known ? "" : open ? " Open" : " Closed";
        return (
          <span
            key={market.id}
            className={`nb-pulse-item${open ? " is-open" : ""}`}
            title={`${market.label} ${open ? "is open" : "is closed"} (weekday hours, holidays not included)`}
          >
            <span className="nb-pulse-dot" aria-hidden="true" />
            <span className="nb-pulse-text">
              {market.label}
              {status}
            </span>
          </span>
        );
      })}
    </div>
  );
}