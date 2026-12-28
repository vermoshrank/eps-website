This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Publish an EPS article

1. Open the Academic team’s approved Google Doc. Choose **File → Download → PDF Document (.pdf)**. Place the downloaded file in `public/articles/` and give it a stable filename such as `how-we-value-time.pdf`. Keep the exported PDF intact.
2. Copy the example below into the `entries` array in `app/article-content.ts`. Replace the example values with the original title, byline in author order, publication date (`YYYY-MM-DD`), and a short summary. Choose a unique lowercase, hyphenated slug and keep it stable so shared links continue to work.

```ts
{
  slug: "how-we-value-time",
  title: "How We Value Time",
  authors: ["Example Author"],
  publishedOn: "2026-11-20",
  summary: "Why might someone value an hour saved today more than an hour saved next year?",
  pdf: "/articles/how-we-value-time.pdf",
},
```

3. If EPS has an approved cover, add the image under `public/articles/` and include a `cover` field with `src` and descriptive `alt` text. The archive uses the EPS logo when the `cover` field is omitted.
4. Run `npm run lint` and `npm run build`. Preview `/articles`, open the title, and check **Open PDF**. The archive lists articles newest first.

## Change the homepage podcast

1. Copy the new podcast show's Spotify link. In a link like `https://open.spotify.com/show/2QDdoWMDXdkZvnHTD0Wblm?si=...`, the show ID is `2QDdoWMDXdkZvnHTD0Wblm`. Copy only the part after `/show/` and before any `?`.
2. In [app/home-content.ts](app/home-content.ts), replace `spotifyShowId` with the new ID and set `podcast.title` to the new show name. The ID updates both the embedded player and the **All episodes on Spotify** link.
3. In [app/page.tsx](app/page.tsx), update the introductory paragraph in the section with `id="podcast"` to match the new show. This text is maintained separately from Spotify.
4. Run `npm run dev` and open [the homepage podcast section](http://localhost:3000/#podcast). Check that the heading and player show the new podcast and that the Spotify link opens its show page in a new tab.

Episodes published to the same Spotify show appear in the embed automatically. Edit the homepage paragraph if you want to highlight a different episode.

## Update the Meet the Team page

1. Replace the academic year and update each portfolio in [content/team.ts](content/team.ts) from the approved roster. Keep section IDs stable for shared jump links. List leads before other members. The Presidential section uses `featuredCount: 2` to display its first two profiles together.
2. Save approved headshots in `public/team/` with lowercase, hyphenated filenames and set each member’s `headshot` to its `/team/` URL. Preview the square crop. Leave `headshot` out to show initials.
3. Add `bio` and `linkedIn` only when approved for publication. Use a full `https://www.linkedin.com/in/…` profile URL.
4. Preview `/team` on desktop and mobile. Check each section, its jump link, and the portrait crops. Run `npm run lint` and `npm run build`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

