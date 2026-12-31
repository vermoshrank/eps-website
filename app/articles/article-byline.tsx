/* Format author names and publication dates consistently in the archive and article reader. */

import type { Article } from "@/content/articles";

const dateFormat = new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" });
const authorFormat = new Intl.ListFormat("en-CA", { type: "conjunction" });

export function ArticleByline({ article }: { article: Article }) {
  return (
    <p className="article-byline">
      <span>By {authorFormat.format(article.authors)}</span>
      <time dateTime={article.publishedOn}>{dateFormat.format(new Date(article.publishedOn))}</time>
    </p>
  );
}
