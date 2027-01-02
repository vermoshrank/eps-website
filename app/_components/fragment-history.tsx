/* Keep native section links and skip links in sync with the App Router. */

"use client";

import { useEffect } from "react";

export function FragmentHistory() {
  useEffect(() => {
    // A native fragment jump creates an entry without router state. Register
    // that entry with Next without adding a second Back step or moving focus.
    function syncFragment() {
      if (window.history.state === null) {
        window.history.replaceState(null, "", window.location.href);
      }
    }

    // The browser restores saved scroll positions after popstate. Only explicit
    // section jumps should animate, never Back or Forward between pages.
    function restoreScroll(event: PopStateEvent) {
      if (event.state === null) return;
      const root = document.documentElement;
      root.setAttribute("data-restoring-scroll", "");
      requestAnimationFrame(() => root.removeAttribute("data-restoring-scroll"));
    }

    window.addEventListener("hashchange", syncFragment);
    window.addEventListener("popstate", restoreScroll);
    return () => {
      window.removeEventListener("hashchange", syncFragment);
      window.removeEventListener("popstate", restoreScroll);
    };
  }, []);

  return null;
}
