import { NextResponse, type NextRequest } from "next/server";
import { articles } from "./app/article-content";

// Include each reader route and its published PDF and optional cover image.
const publishedPaths = new Set(articles.flatMap(({ slug, pdf, cover }) =>
  cover ? [`/articles/${slug}`, pdf, cover.src] : [`/articles/${slug}`, pdf],
));

// Reject unknown article paths before Next streams the reader shell with HTTP 200.
export function proxy(request: NextRequest) {
  if (!publishedPaths.has(request.nextUrl.pathname)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: "/articles/:slug" };
