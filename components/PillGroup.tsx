"use client";

import { useLayoutEffect, useRef } from "react";

type Tone = "up" | "down";

type Props<T extends string> = {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  counts?: Partial<Record<T, number>>;
  tones?: Partial<Record<T, Tone>>;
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
    observer.observe(active);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [value]);

  return (
    <div
      ref={groupRef}
      className={`group pill-group${className ? ` ${className}` : ""}`}
      role="group"
      aria-label={label}
    >
      <span ref={indicatorRef} className="pill-indicator" aria-hidden="true" />
      {options.map((option) => {
        const count = counts?.[option.id];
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
            {count !== undefined && <span className="pill-count">{count}</span>}
          </button>
        );
      })}
    </div>
  );
}