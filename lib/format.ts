import type { Currency, Timeframe } from "./types";

export type Direction = "up" | "down" | "flat";

const priceFormatters: Record<Currency, Intl.NumberFormat> = {
  INR: new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  USD: new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
};

const percentFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const relativeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

const relativeUnits: { unit: Intl.RelativeTimeFormatUnit; seconds: number }[] = [
  { unit: "year", seconds: 60 * 60 * 24 * 365 },
  { unit: "month", seconds: 60 * 60 * 24 * 30 },
  { unit: "week", seconds: 60 * 60 * 24 * 7 },
  { unit: "day", seconds: 60 * 60 * 24 },
  { unit: "hour", seconds: 60 * 60 },
  { unit: "minute", seconds: 60 },
];

export function formatPrice(value: number, currency: Currency): string {
  return priceFormatters[currency].format(value);
}

export function formatPercent(value: number): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${percentFormatter.format(value)}%`;
}

export function getDirection(value: number): Direction {
  if (value > 0) return "up";
  if (value < 0) return "down";
  return "flat";
}

export function formatRelativeTime(isoDate: string, now: Date = new Date()): string {
  const timestamp = new Date(isoDate).getTime();
  if (Number.isNaN(timestamp)) return "";

  const diffSeconds = (timestamp - now.getTime()) / 1000;
  if (Math.abs(diffSeconds) < 60) return "just now";

  for (const { unit, seconds } of relativeUnits) {
    if (Math.abs(diffSeconds) >= seconds) {
      return relativeFormatter.format(Math.round(diffSeconds / seconds), unit);
    }
  }

  return "just now";
}

export function formatChartLabel(time: string, timeframe: Timeframe): string {
  const date = new Date(time);

  if (timeframe === "1D") {
    return date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  }

  if (timeframe === "1Y") {
    return date.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
  }

  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}