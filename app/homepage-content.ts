// The active homepage reads event, recruitment, and contact data from home-content.ts.
type UpcomingEvent = {
  title: string;
  date: string; // ISO calendar date, YYYY-MM-DD
  time: string; // Include the time zone.
  location: string;
  rsvpUrl?: string;
};

type InstagramPost = {
  title: string;
  thumbnail: string;
  url: string;
};

type HomepageContent = {
  nextEvent: UpcomingEvent | null;
  recruitment: { applicationUrl: string } | null;
  posts: InstagramPost[];
  contacts: { instagram: string; general: string; partnerships: string };
};

export const homepage: HomepageContent = {
  nextEvent: null,
  recruitment: null,
  // Artwork and permalinks are paired in the club's public Wix Instagram feed.
  posts: [
    {
      title: "Can supply-side subsidies bring back housing affordability?",
      thumbnail: "/eps/housing.webp",
      url: "https://www.instagram.com/reel/DgBfuiNSskp/",
    },
    {
      title: "A costly FOMO: Objections to Pascal’s wager",
      thumbnail: "/eps/pascal.webp",
      url: "https://www.instagram.com/reel/Df7x0B8TPQx/",
    },
    {
      title: "The art of betrayal: A prisoner’s dilemma simulation",
      thumbnail: "/eps/dilemma.webp",
      url: "https://www.instagram.com/reel/DfyVW68S1p8/",
    },
  ],
  contacts: {
    instagram: "https://www.instagram.com/epsubc/",
    general: "mailto:eps.execs@gmail.com",
    partnerships: "mailto:eps.execs.finance@gmail.com",
  },
};
