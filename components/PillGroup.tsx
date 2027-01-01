"use client";

import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import { formatPercent, getDirection } from "@/lib/format";

type Tone = "up" | "down";

type Props<T extends string> = {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  counts?: Partial<Record<T, number>>;
  tones?: Partial<Record<T, Tone>>;
  moods?: Partial<Record<T, number>>;
};

function PillLabel({ text }: { text: string }) {
  const match = text.match(/^(.*?)\s*([\u2191\u2193])$/);
  if (!match) return <>{text}</>;
  const direction = match[2] === "\u2191" ? "up" : "down";
  return (
    <>
      {match[1]} <span className={`pill-arrow pill-arrow-${direction}`}>{match[2]}</span>
    </>
  );
}

export default function PillGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
  counts,
  tones,
  moods,
}: Props<T>) {
  const groupRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    const indicator = indicatorRef.current;
    const active = group?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!group || !indicator || !active) return;

    const place = () => {
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.height = `${active.offsetHeight}px`;
      indicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
      indicator.style.opacity = "1";
    };

    place();
    const frame = requestAnimationFrame(() => indicator.classList.add("ready"));
    const observer = new ResizeObserver(place);
    observer.observe(group);
    group.querySelectorAll("button").forEach((button) => observer.observe(button));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [value]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const index = options.findIndex((option) => option.id === value);
    if (index === -1) return;
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = (index + step + options.length) % options.length;
    event.preventDefault();
    onChange(options[next].id);
    groupRef.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  }

  return (
    <div
      ref={groupRef}
      className={`group pill-group${className ? ` ${className}` : ""}`}
      role="group"
      aria-label={label}
      onKeyDown={handleKeyDown}
    >
      <span ref={indicatorRef} className="pill-indicator" aria-hidden="true" />
      {options.map((option) => {
        const count = counts?.[option.id];
        const mood = moods?.[option.id];
        return (
          <button
            key={option.id}
            type="button"
            className={value === option.id ? "chip active" : "chip"}
            aria-pressed={value === option.id}
            data-tone={tones?.[option.id]}
            onClick={() => onChange(option.id)}
          >
            <PillLabel text={option.label} />
            {mood !== undefined && (
              <span className={`pill-mood ${getDirection(mood)}`}>{formatPercent(mood)}</span>
            )}
            {count !== undefined && <span className="pill-count">{count}</span>}
          </button>
        );
      })}
    </div>
  );
}