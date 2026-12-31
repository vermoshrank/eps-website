/* Link to homepage sections from any page and handle keyboard and pointer dismissal of the Home menu. */

"use client";

import { useEffect, useRef } from "react";
import { Icon } from "./icons";

// Section links shared by the homepage and the rest of the site.
const homeSections = [
  { label: "About", hash: "#mission" },
  { label: "What We Do", hash: "#programs" },
  { label: "Events", hash: "#events" },
  { label: "Podcast", hash: "#podcast" },
  { label: "FAQ", hash: "#faq" },
];

// Render a Home dropdown with links to the homepage and its sections.
export function HomeNavigation({ isHome }: { isHome: boolean }) {
  const dropdown = useRef<HTMLDetailsElement>(null);

  // Listen on the document so presses outside the dropdown reach the handler.
  useEffect(() => {
    // Close the dropdown when a press lands outside it.
    function closeOnOutsidePress(event: PointerEvent) {
      const element = dropdown.current;
      if (element?.open && event.target instanceof Node && !element.contains(event.target)) {
        element.open = false;
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    // Remove the document listener when the component unmounts.
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, []);

  // Close the dropdown when a visitor follows a link.
  function closeOnSelect() {
    if (dropdown.current) dropdown.current.open = false;
  }

  return (
    <details
      className="home-nav"
      ref={dropdown}
      onBlur={(event) => {
        // Close after focus moves to another control outside the dropdown.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        // Return focus to the trigger when Escape dismisses the dropdown.
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.preventDefault();
        event.currentTarget.querySelector("summary")?.focus();
        event.currentTarget.open = false;
      }}
    >
      {/* Native trigger for the Home dropdown. */}
      <summary className="nav-control home-nav-trigger">
        <span className="home-nav-label"><span>Home</span><Icon name="chevron" size={15} /></span>
      </summary>
      {/* Home overview and section shortcuts. */}
      <ul className="home-nav-links">
        <li><a href={isHome ? "#top" : "/"} aria-current={isHome ? "page" : undefined} onClick={closeOnSelect}>Home overview</a></li>
        {/* Link to local anchors on the homepage and prefix them with / elsewhere. */}
        {homeSections.map(({ label, hash }) => (
          <li key={hash}><a href={isHome ? hash : `/${hash}`} onClick={closeOnSelect}>{label}</a></li>
        ))}
      </ul>
    </details>
  );
}
