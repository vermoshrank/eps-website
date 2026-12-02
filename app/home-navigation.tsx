"use client";

import { useEffect, useRef } from "react";
import { Icon } from "./icons";

const homeSections = [
  { label: "About", hash: "#mission" },
  { label: "What We Do", hash: "#programs" },
  { label: "Events", hash: "#events" },
  { label: "FAQ", hash: "#faq" },
];

export function HomeNavigation({ isHome }: { isHome: boolean }) {
  const dropdown = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOnOutsidePress(event: PointerEvent) {
      const element = dropdown.current;
      if (element?.open && event.target instanceof Node && !element.contains(event.target)) {
        element.open = false;
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, []);

  function closeOnSelect() {
    if (dropdown.current) dropdown.current.open = false;
  }

  return (
    <details
      className="home-nav"
      ref={dropdown}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.preventDefault();
        event.currentTarget.querySelector("summary")?.focus();
        event.currentTarget.open = false;
      }}
    >
      <summary className="nav-control home-nav-trigger">
        <span className="home-nav-label"><span>Home</span><Icon name="chevron" size={15} /></span>
      </summary>
      <ul className="home-nav-links">
        <li><a href={isHome ? "#top" : "/"} aria-current={isHome ? "page" : undefined} onClick={closeOnSelect}>Home overview</a></li>
        {homeSections.map(({ label, hash }) => (
          <li key={hash}><a href={isHome ? hash : `/${hash}`} onClick={closeOnSelect}>{label}</a></li>
        ))}
      </ul>
    </details>
  );
}
