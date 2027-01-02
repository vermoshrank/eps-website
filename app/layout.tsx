/* Set the document language, default metadata, local fonts and global styles for every route. */

import type { Metadata } from "next";
import localFont from "next/font/local";
import { FragmentHistory } from "./_components/fragment-history";
import "./globals.css";

// The root layout exposes the bundled fonts as CSS variables for all pages.
const openSans = localFont({
  src: "./fonts/open-sans-latin.woff2",
  weight: "400 700",
  variable: "--open-sans",
  display: "swap",
});

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/playfair-display-latin-italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UBC Economic theory & Philosophy Society (EPS)",
  description:
    "Explore economic theory, game theory, philosophy, and ethics with UBC students through articles, podcasts, events, and the EPS Research Lab.",
};

// Set the document language and expose the shared fonts to every page.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" data-scroll-behavior="smooth" className={`${openSans.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <FragmentHistory />
        {children}
      </body>
    </html>
  );
}
