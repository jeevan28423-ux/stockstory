"use client";

import { useEffect, useRef } from "react";

const TILE_WIDTH = 1200;
const HEIGHT = 400;
const POINTS = 120;
const STEP = TILE_WIDTH / POINTS;
const TOTAL_WIDTH = TILE_WIDTH * 2;
const UP_COLOR = "#22C55E";
const DOWN_COLOR = "#EF4444";

function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildSeries(): number[] {
  const random = createRandom(7);
  const walk: number[] = [0];
  let momentum = 0;
  let volatility = 1;
  for (let i = 1; i <= POINTS; i++) {
    volatility = Math.min(2.2, Math.max(0.5, volatility + (random() - 0.5) * 0.3));
    momentum = momentum * 0.4 + (random() - 0.5) * volatility * 14;
    walk.push(walk[i - 1] + momentum);
  }
  const levels = walk.map((value, i) => {
    const wave =
      Math.sin((i / POINTS) * Math.PI * 4) * 70 +
      Math.sin((i / POINTS) * Math.PI * 2 + 1) * 40;
    return value + wave;
  });
  const end = levels[POINTS];
  const start = levels[0];
  const flat = levels.map((value, i) => value - start - ((end - start) * i) / POINTS);
  const min = Math.min(...flat);
  const max = Math.max(...flat);
  const span = max - min || 1;
  return flat.map((value) => 40 + ((max - value) / span) * (HEIGHT - 80));
}

const SERIES = buildSeries();

function buildLine(): string {
  const total = POINTS * 2;
  let d = `M0 ${SERIES[0].toFixed(1)}`;
  for (let i = 1; i <= total; i++) {
    d += ` L${(i * STEP).toFixed(1)} ${SERIES[i % POINTS].toFixed(1)}`;
  }
  return d;
}

function buildStops() {
  const total = POINTS * 2;
  const stops: { offset: string; color: string }[] = [];
  let current = "";
  for (let i = 1; i <= total; i++) {
    const from = SERIES[(i - 1) % POINTS];
    const to = SERIES[i % POINTS];
    const color = to < from ? UP_COLOR : DOWN_COLOR;
    const offset = ((i - 1) / total).toFixed(5);
    if (color !== current) {
      if (current) stops.push({ offset, color: current });
      stops.push({ offset, color });
      current = color;
    }
  }
  stops.push({ offset: "1", color: current });
  return stops;
}

const LINE = buildLine();
const AREA = `${LINE} L${TOTAL_WIDTH} ${HEIGHT} L0 ${HEIGHT} Z`;
const STOPS = buildStops();

export function HeroBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      root.classList.toggle("hb-paused", !entry.isIntersecting);
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hb" ref={rootRef} aria-hidden="true">
      <div className="hb-grid" />
      <svg
        className="hb-svg"
        viewBox={`0 0 ${TOTAL_WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id="hb-grad"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2={TOTAL_WIDTH}
            y2="0"
          >
            {STOPS.map((stop, index) => (
              <stop key={index} offset={stop.offset} stopColor={stop.color} />
            ))}
          </linearGradient>
        </defs>
        <path
          d={AREA}
          style={{ fill: "url(#hb-grad)", fillOpacity: 0.1, stroke: "none" }}
        />
        <path d={LINE} style={{ fill: "none", stroke: "url(#hb-grad)" }} />
      </svg>
    </div>
  );
}

export default HeroBackdrop;