/* Measure the sticky header for anchor links and control its shadow and visibility on scroll. */

"use client";

import { type ReactNode, useEffect, useRef } from "react";

export function StickyMasthead({ children }: { children: ReactNode }) {
  const mastheadRef = useRef<HTMLElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);

  // Measure the header and connect its scroll and resize listeners.
  useEffect(() => {
    const masthead = mastheadRef.current;
    const marker = markerRef.current;
    if (!masthead || !marker) return;

    const root = document.documentElement;
    // Match the mobile breakpoint in site-header.css.
    const mobile = window.matchMedia("(max-width: 680px)");
    let mastheadHeight = 0;
    let lastScrollY = Math.max(0, window.scrollY);
    // Share the measured height with CSS for anchor scrolling and hero sizing.
    const updateOffset = () => {
      mastheadHeight = masthead.getBoundingClientRect().height;
      root.style.setProperty("--masthead-height", `${mastheadHeight}px`);
    };
    updateOffset();

    // On mobile, hide on downward scroll and show on upward scroll once past the top.
    const updateVisibility = () => {
      const scrollY = Math.max(0, window.scrollY);
      if (!mobile.matches || scrollY <= mastheadHeight + 32) {
        masthead.removeAttribute("data-scroll-hidden");
        lastScrollY = scrollY;
        return;
      }

      // Accumulate small movements until they reach the threshold to avoid flicker.
      const distance = scrollY - lastScrollY;
      if (Math.abs(distance) < 12) return;
      masthead.toggleAttribute("data-scroll-hidden", distance > 0);
      lastScrollY = scrollY;
    };
    window.addEventListener("scroll", updateVisibility, { passive: true });
    mobile.addEventListener("change", updateVisibility);

    const sizeObserver = new ResizeObserver(updateOffset);
    sizeObserver.observe(masthead);

    // The header gets a shadow once the marker has scrolled out of view.
    const scrollObserver = new IntersectionObserver(([entry]) => {
      masthead.toggleAttribute("data-scrolled", !entry.isIntersecting);
    });
    scrollObserver.observe(marker);

    // Disconnect observers and remove the height override on unmount.
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      mobile.removeEventListener("change", updateVisibility);
      sizeObserver.disconnect();
      scrollObserver.disconnect();
      root.style.removeProperty("--masthead-height");
    };
  }, []);

  return (
    <>
      {/* The marker determines when the sticky header gains a shadow. */}
      <div className="masthead-scroll-marker" ref={markerRef} aria-hidden="true" />
      <header className="masthead" ref={mastheadRef}>{children}</header>
    </>
  );
}
