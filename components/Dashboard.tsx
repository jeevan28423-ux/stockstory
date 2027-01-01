"use client";

import { useMemo, useState } from "react";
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

function changeFor(stock: Stock, timeframe: Timeframe) {
  if (timeframe === "1D") return stock.dayChangePercent;
  return stock.performance[timeframe]?.changePercent ?? 0;
}

export default function Dashboard({ stocks, source }: Props) {
  const [category, setCategory] = useState<CategoryId>(DEFAULT_CATEGORY);
  const [sort, setSort] = useState<SortMode>(DEFAULT_SORT);
  const [timeframe, setTimeframe] = useState<Timeframe>(DEFAULT_TIMEFRAME);

  const categoryMoods = useMemo(() => {
    const totals = new Map<CategoryId, { sum: number; count: number }>();
    for (const stock of stocks) {
      const change = changeFor(stock, timeframe);
      const ids: CategoryId[] = ["all", stock.category];
      for (const id of ids) {
        const entry = totals.get(id) ?? { sum: 0, count: 0 };
        entry.sum += change;
        entry.count += 1;
        totals.set(id, entry);
      }
    }
    const result: Partial<Record<CategoryId, number>> = {};
    totals.forEach((entry, id) => {
      result[id] = entry.sum / entry.count;
    });
    return result;
  }, [stocks, timeframe]);

  const sortCounts = useMemo(() => {
    const scope =
      category === "all" ? stocks : stocks.filter((stock) => stock.category === category);
    const counts: Partial<Record<SortMode, number>> = {
      gainers: scope.filter((stock) => changeFor(stock, timeframe) > 0).length,
      losers: scope.filter((stock) => changeFor(stock, timeframe) < 0).length,
    };
    return counts;
  }, [stocks, category, timeframe]);

  return (
    <>
      <FilterBar
        category={category}
        sort={sort}
        timeframe={timeframe}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        onTimeframeChange={setTimeframe}
        categoryMoods={categoryMoods}
        sortCounts={sortCounts}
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