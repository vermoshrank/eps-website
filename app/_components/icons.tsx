/* Provide the shared SVG icons for navigation, actions and social links. */

import type { ReactNode } from "react";

const paths = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  down: <path d="M12 4v15m-6-6 6 6 6-6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  external: <path d="M6 18 18 6M6.5 6H18v11.5" />,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" /></>,
  linkedin: (
    <path fill="currentColor" stroke="none" fillRule="evenodd" d="
      M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z
      M6.5 4.6a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 1 0 0-3.4Z
      M5 9.5h3V19H5Z
      M10 9.5h2.9v1.3c.5-.9 1.5-1.55 2.9-1.55 2.8 0 3.5 1.8 3.5 4.5V19h-3v-5c0-1.2-.2-2.2-1.5-2.2-1.4 0-1.8 1-1.8 2.4V19h-3Z"
    />
  ),
  book: <><path d="M12 6.5C9.4 4.6 5.4 4.1 2 4.8v14c3.7-.8 7.1 0 10 1.8 2.9-1.8 6.3-2.6 10-1.8v-14c-3.4-.7-7.4-.2-10 1.7Zm0 0v14" /><path d="M5 8.1c1.4-.1 2.8.1 4.1.7m5.8 0c1.3-.6 2.7-.8 4.1-.7" /></>,
  dice: <><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z M3 7l9 5 9-5m-9 5v10" /><g fill="currentColor" stroke="none"><ellipse cx="12" cy="7" rx="1.5" ry=".85" /><circle cx="6" cy="11.4" r="1" /><circle cx="9" cy="16.9" r="1" /><circle cx="15.2" cy="16.6" r="1" /><circle cx="16.9" cy="14" r="1" /><circle cx="18.5" cy="11.5" r="1" /></g></>,
  chart: <><path d="M3 3v17h18M6.5 13.5l4.3-4.2 3 2.2 6-6M16 5.5h3.8v3.8" /><path d="M7 17v-1m4 1v-3m4 3v-2m4 2v-5" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-14 4h2m3 0h2m-7 3h2" /></>,
  plus: <path d="M4 12h16m-8-8v16" />,
  minus: <path d="M4 12h16" />,
} satisfies Record<string, ReactNode>;

// Icons inherit the surrounding color. Visible text or the parent control supplies the label.
export function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

