"use client";

import { useEffect, useRef } from "react";

const SPACING = 28;
const RADIUS = 120;
const MIN_DOT = 0.5;
const MAX_DOT = 2.4;
const MAX_ALPHA = 0.55;
const DECAY = 0.9;

export default function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const decay = reduced ? 0.6 : DECAY;

    let width = 0;
    let height = 0;
    let cols = 0;
    let dpr = 1;
    let levels = new Float32Array(0);
    let pointerX = -9999;
    let pointerY = -9999;
    let active = false;
    let frame = 0;

    const tick = () => {
      frame = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#000000";
      let changed = false;

      for (let i = 0; i < levels.length; i += 1) {
        const x = (i % cols) * SPACING + SPACING / 2;
        const y = Math.floor(i / cols) * SPACING + SPACING / 2;
        let target = 0;
        if (active) {
          const dx = x - pointerX;
          const dy = y - pointerY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < RADIUS) {
            const t = 1 - distance / RADIUS;
            target = t * t;
          }
        }
        const previous = levels[i];
        let level = Math.max(previous * decay, target);
        if (level < 0.01) level = 0;
        levels[i] = level;
        if (Math.abs(level - previous) > 0.001) changed = true;
        if (level > 0) {
          ctx.globalAlpha = level * MAX_ALPHA;
          ctx.beginPath();
          ctx.arc(x, y, MIN_DOT + level * (MAX_DOT - MIN_DOT), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (changed) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cols = Math.ceil(width / SPACING);
      levels = new Float32Array(cols * Math.ceil(height / SPACING));
      start();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      active = true;
      start();
    };

    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      pointerX = touch.clientX;
      pointerY = touch.clientY;
      active = true;
      start();
    };

    const onLeave = () => {
      active = false;
      start();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onLeave, { passive: true });
    window.addEventListener("touchcancel", onLeave, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onLeave);
      window.removeEventListener("touchcancel", onLeave);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="dot-field" aria-hidden="true" />;
}