/* Track viewport entry so homepage sections appear once and program cards can fade in again. */

"use client";

import { useLayoutEffect } from "react";
import "./section-reveals.css";

export default function SectionReveals() {
  // Set initial reveal states before the browser paints.
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const pending = new Set<HTMLElement>();
    // Update reveal states as items enter or leave the viewport.
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!(target instanceof HTMLElement)) continue;

        // Each program item can fade again after it has left the viewport.
        if (target.hasAttribute("data-program-reveal")) {
          target.dataset.programReveal = isIntersecting ? "visible" : "waiting";
          continue;
        }

        if (!isIntersecting) continue;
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

    const programItems = document.querySelectorAll<HTMLElement>("[data-program-reveal]");
    for (const item of programItems) observer.observe(item);

    // Disconnect the observer and clear any reusable reveal states.
    return () => {
      observer.disconnect();
      for (const target of pending) target.dataset.reveal = "";
      for (const item of programItems) item.dataset.programReveal = "";
    };
  }, []);

  return null;
}
