# UBC Economic theory & Philosophy Society

The EPS website uses the Next.js App Router and TypeScript.

## Run locally

Use Node.js 20.9 or newer. Run these commands from the repository root.

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to check your changes.

## Where to make changes

| What you're editing | Where to look |
| --- | --- |
| Events, recruitment, podcast and Instagram posts | [content/home.ts](content/home.ts) |
| Club email addresses and Instagram profile | [content/contacts.ts](content/contacts.ts) |
| Article metadata, PDFs and Markdown | [content/articles.ts](content/articles.ts) and [public/articles/](public/articles/) |
| Team roster and headshots | [content/team.ts](content/team.ts) and [public/team/](public/team/) |
| Homepage (`/`) | [app/(home)/](app/%28home%29/) |
| Archive and reader (`/articles` and `/articles/[slug]`) | [app/articles/](app/articles/) |
| Team page (`/team`) | [app/team/](app/team/) |
| Shared navigation and icons | [app/_components/](app/_components/) |
| Site layout, fonts and base styles | [app/layout.tsx](app/layout.tsx), [app/fonts/](app/fonts/) and [app/globals.css](app/globals.css) |

Keep components and styles beside the route that uses them. Move components used across routes into `app/_components/`. The article reader and [proxy.ts](proxy.ts) both use the published entries in `content/articles.ts`.

## Publish an EPS article

1. In the Academic team’s approved Google Doc, use **File → Download** to export **PDF Document (.pdf)** and **Markdown (.md)**. Save both files in `public/articles/` with the same base name, such as `how-we-value-time.pdf` and `how-we-value-time.md`. Keep the PDF intact.
2. Copy the example below into the `entries` array in [content/articles.ts](content/articles.ts). Replace the example values with the original title, byline in author order, publication date (`YYYY-MM-DD`), and a short summary. Choose a unique lowercase, hyphenated slug and keep it stable so shared links continue to work. Only the PDF needs a path in the entry.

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
4. Run `npm run dev`, open the article from `/articles`, and compare it with **Open PDF**. Check the title, author names, figures, equations, tables and footnotes at phone and desktop widths. Fix any export issues in the Markdown file. Run `npm run lint` and `npm run build` before publishing.

The reader displays matching Markdown as formatted text and always links to the PDF. If the Markdown file is missing or empty, it embeds the PDF. To upgrade an older article, add its matching `.md` file and rebuild. No metadata change is needed.

### Check the Markdown export

- The site supplies the title and byline. It skips a matching first title. Remove any repeated byline and any stray leading tabs or `#####` prefixes that Docs added to ordinary paragraphs.
- Use `##` for section headings and `[^1]` with a matching `[^1]: Source` paragraph for footnotes. Raw HTML is ignored.
- Use `$x$` for inline math or put `$$` on separate lines above and below a display equation. Escape currency as `\$10`. See [Russell’s Theory of Descriptions](public/articles/russells-theory-of-descriptions.md) for examples.
- Embedded images from Docs are supported. Check for missing figures, especially images that had text wrapped around them. For separate files, use a subfolder such as `public/articles/how-we-value-time/` and insert `![Description of the figure](/articles/how-we-value-time/figure.png)`.

## Change the homepage podcast

1. Copy the new podcast show's Spotify link. In a link like `https://open.spotify.com/show/2QDdoWMDXdkZvnHTD0Wblm?si=...`, the show ID is `2QDdoWMDXdkZvnHTD0Wblm`. Copy only the part after `/show/` and before any `?`.
2. In [content/home.ts](content/home.ts), replace `spotifyShowId` and update `podcast.title` and `podcast.description`. The ID updates both the embedded player and the **All episodes on Spotify** link.
3. Run `npm run dev` and open [the homepage podcast section](http://localhost:3000/#podcast). Check that the heading and player show the new podcast and that the Spotify link opens its show page in a new tab.

Episodes published to the same Spotify show appear in the embed automatically. Edit `podcast.description` to highlight a different episode.

## Update the Meet the Team page

1. Replace the academic year and update each portfolio in [content/team.ts](content/team.ts) from the approved roster. Keep section IDs stable for shared jump links. List leads before other members. The Presidential section uses `eagerHeadshotCount: 2` to load the first two headshots immediately.
2. Save approved headshots in `public/team/` with lowercase, hyphenated filenames and set each member’s `headshot` to its `/team/` URL. Preview the square crop. Leave `headshot` out to show initials.
3. Add `bio` and `linkedIn` only when approved for publication. Use a full `https://www.linkedin.com/in/…` profile URL.
4. Preview `/team` on desktop and mobile. Check each section, its jump link, and the portrait crops. Run `npm run lint` and `npm run build`.
