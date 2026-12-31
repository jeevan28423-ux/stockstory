"use client";

import { useEffect } from "react";

export default function ScrollHideController() {
  useEffect(() => {
    const bar =
      document.querySelector<HTMLElement>(".topbar") ??
      document.querySelector<HTMLElement>("header");
    if (!bar) return;

    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      if (y < 80) {
        bar.classList.remove("topbar-hidden");
        lastY = y;
      } else if (delta > 6) {
        if (!bar.contains(document.activeElement)) {
          bar.classList.add("topbar-hidden");
        }
        lastY = y;
      } else if (delta < -6) {
        bar.classList.remove("topbar-hidden");
        lastY = y;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    const onFocus = () => bar.classList.remove("topbar-hidden");

    window.addEventListener("scroll", onScroll, { passive: true });
    bar.addEventListener("focusin", onFocus);

    return () => {
      window.removeEventListener("scroll", onScroll);
      bar.removeEventListener("focusin", onFocus);
      bar.classList.remove("topbar-hidden");
    };
  }, []);

  return null;
}