/* Render the homepage sculpture and orbit artwork with a pause and play control. */

"use client";

import Image from "next/image";
import { useState } from "react";
import { useHydrated } from "@/app/_components/use-hydrated";

/** Rear and front arcs place the sculpture inside the same inclined orbit. */
export function HeroArt() {
  const hydrated = useHydrated();
  const [paused, setPaused] = useState(false);
  return (
    <div className="hero-art" data-paused={hydrated ? paused : undefined}>
      <div className="art-board">
        {/* Background orbit, registration marks, and rotating compass. */}
        <svg className="diagram rear-diagram" viewBox="0 0 600 540" fill="none" aria-hidden="true">
          <g className="registration" stroke="currentColor">
            <path d="M20 35h12m-6-6v12m538-6h12m-6-6v12M20 506h12m-6-6v12m538-6h12m-6-6v12"/>
          </g>
          <g stroke="currentColor" className="construction">
            <circle cx="300" cy="267" r="211" />
            <circle cx="300" cy="267" r="224" strokeDasharray="1 8"/>
            <path d="M301 21v481M59 267h487" strokeDasharray="3 8"/>
          </g>
          <g className="outer-compass" stroke="currentColor">
            {/* Place a tick every five degrees, with a longer mark every sixth tick. */}
            {Array.from({ length: 72 }, (_, i) => (
              <path key={i} transform={`rotate(${i * 5} 300 267)`}
                d={i % 6 === 0 ? "M300 43v12" : "M300 44v4"} />
            ))}
          </g>
          <g className="orbital-path" transform="rotate(-24 300 267)">
            <ellipse cx="300" cy="267" rx="279" ry="116" stroke="currentColor" />
            <circle cx="21" cy="267" r="4.2" fill="currentColor"/>
          </g>
        </svg>
        {/* Place the sculpture between the two diagram layers. */}
        <div className="bust-wrap">
          <Image className="bust" src="/images/philosopher.webp" alt=""
            width={937} height={1250} sizes="(max-width: 680px) 66vw, 34vw" preload />
        </div>
        {/* Draw the near arc in front of the sculpture. */}
        <svg className="diagram front-diagram" viewBox="0 0 600 540" fill="none" aria-hidden="true">
          <g className="orbital-path" transform="rotate(-24 300 267)">
            <path d="M21 267a279 116 0 0 0 558 0" stroke="currentColor" />
            <circle cx="510" cy="343" r="5" fill="currentColor"/>
          </g>
        </svg>
        {/* Toggle both looping artwork animations. */}
        <button type="button" className="motion-button"
          aria-label={paused ? "Play artwork animation" : "Pause artwork animation"}
          onClick={() => setPaused(!paused)}>
          <svg aria-hidden="true" width="13" height="13" viewBox="0 0 12 12" fill="currentColor">
            {paused ? <path d="M2 1l9 5-9 5z"/> : <path d="M2 1h2.2v10H2zm5.8 0H10v10H7.8z"/>}
          </svg>
        </button>
      </div>
    </div>
  );
}
