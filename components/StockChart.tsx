"use client";

import { useMemo } from "react";
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { formatChartLabel, formatPrice, type Direction } from "@/lib/format";
import type { ChartPoint, Currency, Timeframe } from "@/lib/types";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);
ChartJS.defaults.font.family = "Inter, system-ui, sans-serif";

const COLORS: Record<Direction, string> = {
  up: "#15803D",
  down: "#DC2626",
  flat: "#5B7075",
};

type Props = {
  points: ChartPoint[];
  direction: Direction;
  timeframe: Timeframe;
  currency: Currency;
};

export default function StockChart({ points, direction, timeframe, currency }: Props) {
  const color = COLORS[direction];

  const data = useMemo<ChartData<"line">>(
    () => ({
      labels: points.map((point) => formatChartLabel(point.time, timeframe)),
      datasets: [
        {
          data: points.map((point) => point.close),
          borderColor: color,
          backgroundColor: `${color}14`,
          borderWidth: 2,
          fill: true,
          tension: 0.15,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHoverBackgroundColor: color,
          pointHoverBorderWidth: 0,
        },
      ],
    }),
    [points, timeframe, color],
  );

  const options = useMemo<ChartOptions<"line">>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          displayColors: false,
          backgroundColor: "#FFFFFF",
          borderColor: "#C3D3D5",
          borderWidth: 1,
          titleColor: "#5B7075",
          bodyColor: "#1B2B2F",
          padding: 8,
          cornerRadius: 6,
          callbacks: {
            label: (context) => formatPrice(context.parsed.y ?? 0, currency),
          },
        },
      },
      scales: {
        x: { display: false },
        y: { display: false, grace: "5%" },
      },
    }),
    [currency],
  );

  if (points.length < 2) {
    return <p className="chart-empty muted">Chart unavailable</p>;
  }

  return (
    <div className="chart-wrap">
      <Line data={data} options={options} />
    </div>
  );
}