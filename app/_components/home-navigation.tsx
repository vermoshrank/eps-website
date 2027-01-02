/* Link to homepage sections from any page and handle keyboard and pointer dismissal of the Home menu. */

"use client";

import { useEffect, useRef } from "react";
import { Icon } from "./icons";
import { useHydrated } from "./use-hydrated";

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
  const hydrated = useHydrated();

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

  const label = <span className="home-nav-label"><span>Home</span><Icon name="chevron" size={15} /></span>;
  const links = (
    <ul className="home-nav-links" id={hydrated ? undefined : "home-sections"}>
      <li><a href={isHome ? "#top" : "/"} aria-current={isHome ? "page" : undefined} onClick={closeOnSelect}>Home overview</a></li>
      {homeSections.map(({ label, hash }) => (
        <li key={hash}><a href={isHome ? hash : `/${hash}`} onClick={closeOnSelect}>{label}</a></li>
      ))}
    </ul>
  );

  // Without JavaScript the menu is visible only while it is the URL target.
  // Choosing any destination changes that target and closes the menu.
  if (!hydrated) {
    return (
      <div className="home-nav">
        <a className="nav-control home-nav-trigger" href="#home-sections">{label}</a>
        {links}
      </div>
    );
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
      <summary className="nav-control home-nav-trigger">{label}</summary>
      {links}
    </details>
  );
}
