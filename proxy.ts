import { NextResponse, type NextRequest } from "next/server";
import { articles } from "./app/article-content";

const publishedPaths = new Set(articles.flatMap(({ slug, pdf, cover }) =>
  cover ? [`/articles/${slug}`, pdf, cover.src] : [`/articles/${slug}`, pdf],
));

export function proxy(request: NextRequest) {
  // Reject unknown slugs before Next streams the reader shell with HTTP 200.
  if (!publishedPaths.has(request.nextUrl.pathname)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: "/articles/:slug" };
