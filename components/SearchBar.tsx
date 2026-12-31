"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SearchResponse } from "@/lib/types";

export default function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResponse["results"]>([]);
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        });
        const data: SearchResponse = await response.json();
        setResults(data.results ?? []);
        setOpen(true);
      } catch {
        return;
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function select(symbol: string) {
    setOpen(false);
    setQuery("");
    router.push(`/?ticker=${encodeURIComponent(symbol)}`);
  }

  const showDropdown = open && results.length > 0 && query.trim() !== "";

  return (
    <div className="search" ref={boxRef}>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
        placeholder="Search stocks, e.g. TCS, Reliance, Apple"
        aria-label="Search stocks"
      />

      {showDropdown && (
        <div className="search-dropdown">
          {results.map((result) => (
            <button
              key={result.symbol}
              type="button"
              className="search-item"
              onClick={() => select(result.symbol)}
            >
              <span>{result.name}</span>
              <span className="muted">
                {result.symbol} {"\u00b7"} {result.exchange}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}