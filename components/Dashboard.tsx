"use client";

import { useState } from "react";
import FilterBar from "@/components/FilterBar";
import StockGrid from "@/components/StockGrid";
import {
  DEFAULT_CATEGORY,
  DEFAULT_SORT,
  DEFAULT_TIMEFRAME,
} from "@/lib/constants";
import type {
  CategoryId,
  DataSource,
  SortMode,
  Stock,
  Timeframe,
} from "@/lib/types";

type Props = {
  stocks: Stock[];
  source: DataSource;
};

export default function Dashboard({ stocks, source }: Props) {
  const [category, setCategory] = useState<CategoryId>(DEFAULT_CATEGORY);
  const [sort, setSort] = useState<SortMode>(DEFAULT_SORT);
  const [timeframe, setTimeframe] = useState<Timeframe>(DEFAULT_TIMEFRAME);

  return (
    <>
      <FilterBar
        category={category}
        sort={sort}
        timeframe={timeframe}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        onTimeframeChange={setTimeframe}
      />

      {source === "mock" && (
        <p className="notice">
          Showing sample data. Live prices are temporarily unavailable.
        </p>
      )}

      <StockGrid
        key={`${category}-${sort}`}
        stocks={stocks}
        category={category}
        sort={sort}
        timeframe={timeframe}
      />
    </>
  );
}