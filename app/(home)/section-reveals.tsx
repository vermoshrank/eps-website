/* Reveal each homepage section and card once, on first entry into the viewport. */

"use client";

import { useLayoutEffect } from "react";
import "./section-reveals.css";

export default function SectionReveals() {
  // Set initial reveal states before the browser paints.
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const pending = new Set<HTMLElement>();
    // Stop observing revealed items so scrolling back never hides them again.
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue;
        target.dataset.reveal = "entered";
        pending.delete(target);
        observer.unobserve(target);
      }
    });

    // Direct links start fully visible. Links followed later can trigger a reveal.
    const initialTarget = document.querySelector(":target");
    const viewportBottom = document.documentElement.clientHeight;
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal=""]');
    // Measure each target before writing any reveal state to the DOM.
    const positions = Array.from(targets, (target) => ({
      target,
      bounds: target.getBoundingClientRect(),
    }));
    for (const { target, bounds } of positions) {
      if (bounds.bottom <= 0) continue;
      if (initialTarget && (initialTarget.contains(target) || target.contains(initialTarget))) continue;

      // Start sections that are already in view at partial opacity.
      target.dataset.reveal = bounds.top < viewportBottom ? "visible-on-load" : "pending";
      pending.add(target);
      observer.observe(target);
    }

    // Keep entered items visible when returning to a cached homepage.
    return () => {
      observer.disconnect();
      for (const target of pending) target.dataset.reveal = "";
    };
  }, []);

  return null;
}
