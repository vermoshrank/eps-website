/* Prerender each published article and its metadata, with a PDF fallback for missing Markdown. */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/app/_components/icons";
import { articles } from "@/content/articles";
import { ArticleByline } from "../article-byline";
import { ArticleMarkdown, readArticleMarkdown } from "../article-markdown";

// Supply the article routes Next can render ahead of time.
export function generateStaticParams() {
  // Pass each published slug as a route parameter. Cache Components needs a sample when the archive is empty.
  return articles.length ? articles.map(({ slug }) => ({ slug })) : [{ slug: "__empty__" }];
}

// Resolve the requested article or show a 404 for an unknown slug.
async function getArticle({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  // Match the URL slug against the published archive.
  return articles.find((article) => article.slug === slug) ?? notFound();
}

// Use the article's title and summary for page metadata.
export async function generateMetadata(props: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const article = await getArticle(props);
  return { title: `${article.title} | UBC EPS`, description: article.summary };
}

// Prefer a matching Markdown export, keeping the original PDF available for every essay.
export default async function ArticlePage(props: PageProps<"/articles/[slug]">) {
  const article = await getArticle(props);
  const markdown = readArticleMarkdown(article);

  return (
    <article className={markdown ? "article-reader article-reader-text" : "article-reader"}>
      <div className="article-actions">
        <Link className="text-link article-back" href="/articles"><Icon name="arrow" size={16} />Back to Articles</Link>
        <a className="button open-pdf" href={article.pdf} target="_blank" rel="noopener noreferrer">
          Open PDF<span className="sr-only"> in a new tab</span><Icon name="external" size={16} />
        </a>
      </div>
      <header>
        <h1>{article.title}</h1>
        <ArticleByline article={article} />
        <p className="article-summary">{article.summary}</p>
      </header>
      {markdown ? (
        <ArticleMarkdown source={markdown} title={article.title} />
      ) : (
        <object className="article-pdf" data={article.pdf} type="application/pdf" title={`PDF of ${article.title}`}>
          <p>Your browser can open this document using the Open PDF link above.</p>
        </object>
      )}
    </article>
  );
}
