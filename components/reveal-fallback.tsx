"use client";

import { useEffect } from "react";

// Scroll reveal for browsers without scroll timelines (DESIGN.md "Motion"). The server HTML shows every item.
// Only after the page has loaded does this add `.reveal-fallback` to <html>, which hides the `.reveal` items
// that are still below the fold, and then adds `.in` as each one reaches the viewport. It does nothing where
// CSS already animates the reveal, and nothing when the reader asks for reduced motion.
export function RevealFallback() {
  useEffect(() => {
    // CSS animates the reveal where scroll timelines exist; the fallback is only for the other browsers.
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "view()")) {
      return undefined;
    }
    if (typeof IntersectionObserver === "undefined") {
      return undefined;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if (items.length === 0) {
      return undefined;
    }

    const root = document.documentElement;
    root.classList.add("reveal-fallback");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-fallback");
    };
  }, []);

  return null;
}
