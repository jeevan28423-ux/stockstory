"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "stock-analyzer-watchlist";
const EMPTY_LIST: string[] = [];

const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedList: string[] = EMPTY_LIST;

function readList(): string[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedList;

  cachedRaw = raw;

  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedList = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : EMPTY_LIST;
  } catch {
    cachedList = EMPTY_LIST;
  }

  return cachedList;
}

function writeList(next: string[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getServerSnapshot(): string[] {
  return EMPTY_LIST;
}

export function useWatchlist() {
  const tickers = useSyncExternalStore(subscribe, readList, getServerSnapshot);

  const has = useCallback((ticker: string) => tickers.includes(ticker), [tickers]);

  const toggle = useCallback((ticker: string) => {
    const current = readList();
    writeList(
      current.includes(ticker)
        ? current.filter((item) => item !== ticker)
        : [...current, ticker],
    );
  }, []);

  return { tickers, has, toggle };
}