/* List published essays with covers, bylines and summaries that lead readers to each article. */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/app/_components/icons";
import { articles } from "@/content/articles";
import { ArticleByline } from "./article-byline";

export const metadata: Metadata = {
  title: "Articles | UBC EPS",
  description: "Read essays on economics and philosophy from the UBC EPS Academic team.",
};

// Render the published article archive or its empty state.
export default function ArticlesPage() {
  return (
    <>
      {/* Archive title and description. */}
      <header className="archive-heading">
        <h1>Articles</h1>
        <p>Essays on economics and philosophy from the EPS Academic team.</p>
      </header>
      {articles.length ? (
        <ul className="article-list">
          {/* Render each published article with its cover, byline, and summary. */}
          {articles.map((article) => (
            <li key={article.slug}>
              <article className="archive-entry">
                <div className={article.cover ? "article-cover" : "article-cover article-cover-default"}>
                  <Image
                    src={article.cover?.src ?? "/images/eps-article-cover.png"}
                    alt={article.cover?.alt ?? ""}
                    fill
                    sizes="(max-width: 600px) 112px, 230px"
                  />
                </div>
                <div className="archive-copy">
                  <h2><Link href={`/articles/${article.slug}`}>{article.title}<Icon name="arrow" size={23} /></Link></h2>
                  <ArticleByline article={article} />
                  <p className="article-summary">{article.summary}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : <p className="archive-empty">New articles will appear here when they’re published.</p>}
    </>
  );
}
