"use client";

import PillGroup from "@/components/PillGroup";
import { CATEGORIES, SORT_OPTIONS, TIMEFRAMES } from "@/lib/constants";
import type { CategoryId, SortMode, Timeframe } from "@/lib/types";

type Props = {
  category: CategoryId;
  sort: SortMode;
  timeframe: Timeframe;
  onCategoryChange: (value: CategoryId) => void;
  onSortChange: (value: SortMode) => void;
  onTimeframeChange: (value: Timeframe) => void;
  categoryMoods?: Partial<Record<CategoryId, number>>;
  sortCounts?: Partial<Record<SortMode, number>>;
};

export default function FilterBar({
  category,
  sort,
  timeframe,
  onCategoryChange,
  onSortChange,
  onTimeframeChange,
  categoryMoods,
  sortCounts,
}: Props) {
  return (
    <div className="controls">
      <PillGroup
        label="Category"
        className="pg-cat"
        options={CATEGORIES}
        value={category}
        onChange={onCategoryChange}
        moods={categoryMoods}
      />
      <div className="controls-right">
        <PillGroup
          label="Sort by"
          className="pg-sort"
          options={SORT_OPTIONS}
          value={sort}
          onChange={onSortChange}
          counts={sortCounts}
        />
        <PillGroup
          label="Timeframe"
          className="pg-seg"
          options={TIMEFRAMES}
          value={timeframe}
          onChange={onTimeframeChange}
        />
      </div>
    </div>
  );
}