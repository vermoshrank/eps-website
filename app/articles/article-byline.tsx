import type { Article } from "../article-content";

const dateFormat = new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" });
const authorFormat = new Intl.ListFormat("en-CA", { type: "conjunction" });

// Format the author list and publication date consistently across article pages.
export function ArticleByline({ article }: { article: Article }) {
  return (
    <p className="article-byline">
      <span>By {authorFormat.format(article.authors)}</span>
      <time dateTime={article.publishedOn}>{dateFormat.format(new Date(article.publishedOn))}</time>
    </p>
  );
}
