export type Article = {
  slug: string;
  title: string;
  authors: [string, ...string[]];
  publishedOn: string; // Original publication date, YYYY-MM-DD.
  summary: string;
  pdf: `/articles/${string}.pdf`;
  cover?: { src: string; alt: string };
};

const entries: Article[] = [
  {
    slug: "a-costly-fomo",
    title: "A Costly FOMO: Objections to Pascal's Wager",
    authors: ["Peter Wang"],
    publishedOn: "2026-11-18",
    summary: "If the reward is infinite, what could it cost to believe? Peter Wang examines four objections to Pascal’s wager, from the claims of competing religions to the value of the freedom a believer gives up.",
    pdf: "/articles/a-costly-fomo.pdf",
    cover: { src: "/articles/a-costly-fomo-cover.png", alt: "Engraved portrait of Blaise Pascal" },
  },
];

if (new Set(entries.map(({ slug }) => slug)).size !== entries.length) {
  throw new Error("Each EPS article must have a unique slug.");
}

export const articles = entries.toSorted((a, b) => b.publishedOn.localeCompare(a.publishedOn));
