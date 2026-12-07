"use client";

import { type PointerEvent, type ReactNode, useRef } from "react";

// Wrap hero links with touch-specific press feedback.
export function HeroActions({ children }: { children: ReactNode }) {
  const touchTarget = useRef<HTMLAnchorElement | null>(null);

  // Delegate touch handling to the wrapper so presses on a link's children count too.
  function startTouchPress(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary || !(event.target instanceof Element)) return;
    const link = event.target.closest("a");
    if (!link) return;

    link.dataset.touchPressed = "";
    touchTarget.current = link;
  }

  // Clear the original link's pressed state on release, cancellation, or lost capture.
  function endTouchPress(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary || !touchTarget.current) return;

    delete touchTarget.current.dataset.touchPressed;
    touchTarget.current = null;
  }

  return (
    <div
      className="hero-actions"
      onPointerDown={startTouchPress}
      onPointerUp={endTouchPress}
      onPointerCancel={endTouchPress}
      onLostPointerCapture={endTouchPress}
    >
      {children}
    </div>
  );
}
