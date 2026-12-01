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

3. If EPS has an approved cover, add the image under `public/articles/` and include a `cover` field with `src` and descriptive `alt` text. The PDF and metadata entry alone are sufficient.
4. Run `npm run lint` and `npm run build`. Preview `/articles`, open the title, and check **Open PDF**. The archive sorts by publication date and the homepage shows the two newest entries under **Academic Content**.

### Migration handoff

The original [EPS archive](https://epsubc.wixsite.com/home/articles) supplies the bylines and publication dates. The supplied PDF and Wix cover are included for Peter Wang’s *A Costly FOMO*. EPS still needs to supply approved PDF exports for these four articles:

- *Can Supply Side Subsidies Bring Back Housing Affordability?*
- *Language, Logic, and Non-Existence: Bertrand Russell’s Theory of Descriptions*
- *A Market Tells a Thousand Words*
- *The Times They Are a-Changin'—Or Are They?*

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
