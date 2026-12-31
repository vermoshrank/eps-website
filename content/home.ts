/* Supply the homepage with event listings, recruitment details, podcast links and Instagram posts. */

const spotifyShowId = "2QDdoWMDXdkZvnHTD0Wblm";
export const podcast = {
  title: "Penny For Your Thoughts",
  description: "Are people in wealthier countries happier? In our first podcast episode, Thomas Siggers and UBC economist Dr. John F. Helliwell explore the findings of the World Happiness Report.",
  url: `https://open.spotify.com/show/${spotifyShowId}`,
  embedUrl: `https://open.spotify.com/embed/show/${spotifyShowId}`,
} as const;

export type ClubEvent = {
  title: string;
  startsAt: string; // ISO 8601 with the Vancouver offset, e.g. -08:00 in winter.
  location: string;
  rsvpUrl?: string;
};

export type Recruitment = {
  description: string;
  applicationUrl: string;
};

// Add only confirmed events. Set recruitment to null between application cycles.
export const announcements: { events: ClubEvent[]; recruitment: Recruitment | null } = {
  events: [],
  recruitment: null,
};

type InstagramPost = {
  title: string;
  category: string;
  thumbnail: string;
  url: string;
};

// Covers and permalinks are paired in the Instagram gallery on the EPS Wix homepage.
export const instagramPosts: InstagramPost[] = [
  {
    title: "Can supply side subsidies bring back housing affordability?",
    category: "Academic article",
    thumbnail: "/eps/housing.webp",
    url: "https://www.instagram.com/reel/DgBfuiNSskp/",
  },
  {
    title: "A costly FOMO: objections to Pascal’s Wager",
    category: "Academic article",
    thumbnail: "/eps/pascal.webp",
    url: "https://www.instagram.com/reel/Df7x0B8TPQx/",
  },
  {
    title: "The Art of Betrayal",
    category: "Game theory event",
    thumbnail: "/eps/dilemma.webp",
    url: "https://www.instagram.com/reel/DfyVW68S1p8/",
  },
];
