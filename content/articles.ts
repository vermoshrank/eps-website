/* Define the published articles, enforce unique slugs and order the archive newest first. */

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
    slug: "baumols-cost-disease",
    title: "Productivity Comes with a Service Charge: How Baumol’s Cost Disease Drives up Your Costs",
    authors: ["Benjamin Seethalter"],
    publishedOn: "2026-12-04",
    summary: "Why does dining out keep getting more expensive? Benjamin Seethaler uses Baumol’s cost disease to explain how productivity gains in one industry can raise prices in labour-intensive services.",
    pdf: "/articles/baumols-cost-disease.pdf",
    cover: { src: "/articles/baumols-cost-disease-cover.png", alt: "Plated dinner and wine on a candlelit restaurant table" },
  },
  {
    slug: "housing-affordability",
    title: "Can Supply Side Subsidies Bring Back Housing Affordability?",
    authors: ["Benjamin Seethaler", "Shaunak Marde"],
    publishedOn: "2026-11-21",
    summary: "Benjamin Seethaler and Shaunak Marde debate whether government subsidies can make rental housing more affordable and whether zoning reform alone can deliver enough new homes.",
    pdf: "/articles/housing-affordability.pdf",
    cover: { src: "/articles/housing-affordability-cover.jpg", alt: "Illustration of houses beneath an upward-trending price line" },
  },
  {
    slug: "a-costly-fomo",
    title: "A Costly FOMO: Objections to Pascal's Wager",
    authors: ["Peter Wang"],
    publishedOn: "2026-11-18",
    summary: "If the reward is infinite, what could it cost to believe? Peter Wang examines four objections to Pascal’s wager, from the claims of competing religions to the value of the freedom a believer gives up.",
    pdf: "/articles/a-costly-fomo.pdf",
    cover: { src: "/articles/a-costly-fomo-cover.png", alt: "Engraved portrait of Blaise Pascal" },
  },
  {
    slug: "russells-theory-of-descriptions",
    title: "Language, Logic, and Non-Existence: Bertrand Russell’s Theory of Descriptions",
    authors: ["Nikolas Kravariotis-Escuer"],
    publishedOn: "2026-11-06",
    summary: "What does it mean to say that the present king of France is bald when France has no king? Nikolas Kravariotis-Escuer explains how Bertrand Russell uses logic to make sense of claims about things that don’t exist.",
    pdf: "/articles/russells-theory-of-descriptions.pdf",
    cover: { src: "/articles/russells-theory-of-descriptions-cover.png", alt: "Black-and-white portrait of Bertrand Russell" },
  },
  {
    slug: "a-market-tells-a-thousand-words",
    title: "A Market Tells a Thousand Words",
    authors: ["Kabir Jain"],
    publishedOn: "2026-11-01",
    summary: "Kabir Jain uses the economic calculation debate and U.S. wartime production to examine what prices tell us and where government planning can help.",
    pdf: "/articles/a-market-tells-a-thousand-words.pdf",
    cover: { src: "/articles/a-market-tells-a-thousand-words-cover.webp", alt: "Portraits of Otto Bauer and Vladimir Lenin" },
  },
  {
    slug: "the-times-they-are-a-changin-or-are-they",
    title: "The Times They Are a-Changin'—Or Are They?",
    authors: ["Melih Salli"],
    publishedOn: "2026-10-09",
    summary: "Drawing on Hobbes and Rousseau, Melih Salli asks whether technological progress changes human nature or simply gives us new ways to grapple with old anxieties.",
    pdf: "/articles/the-times-they-are-a-changin-or-are-they.pdf",
    cover: { src: "/articles/the-times-they-are-a-changin-or-are-they-cover.jpg", alt: "American Progress (1872), a painting by John Gast" },
  },
];

// Collect route slugs and reject duplicates before exporting the archive.
if (new Set(entries.map(({ slug }) => slug)).size !== entries.length) {
  throw new Error("Each EPS article must have a unique slug.");
}

// Sort the archive newest first by its ISO publication dates.
export const articles = entries.toSorted((a, b) => b.publishedOn.localeCompare(a.publishedOn));
