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
};

export default function FilterBar({
  category,
  sort,
  timeframe,
  onCategoryChange,
  onSortChange,
  onTimeframeChange,
}: Props) {
  return (
    <div className="controls">
      <PillGroup
        label="Category"
        options={CATEGORIES}
        value={category}
        onChange={onCategoryChange}
      />
      <div className="controls-right">
        <PillGroup
          label="Sort by"
          options={SORT_OPTIONS}
          value={sort}
          onChange={onSortChange}
        />
        <PillGroup
          label="Timeframe"
          options={TIMEFRAMES}
          value={timeframe}
          onChange={onTimeframeChange}
        />
      </div>
    </div>
  );
}