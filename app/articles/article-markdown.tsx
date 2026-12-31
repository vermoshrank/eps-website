/* Read and render article Markdown exports with support for equations, figures and footnotes. */

import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import type { Root } from "mdast";
import { toString } from "mdast-util-to-string";
import Markdown, { defaultUrlTransform } from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import type { Article } from "@/content/articles";

// Only look up files belonging to a published entry. Next prerenders these pages at build time.
export function readArticleMarkdown({ pdf }: Article) {
  const file = join(process.cwd(), "public/articles", `${basename(pdf, ".pdf")}.md`);
  try {
    return readFileSync(file, "utf8").trim();
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return "";
    throw error;
  }
}

// Google Docs may export the title as a heading, bold text, or an ordinary paragraph.
function omitRepeatedTitle(title: string) {
  const normalize = (text: string) => text.toLowerCase().replace(/[\s'’"“”]/g, "");
  return (tree: Root) => {
    const first = tree.children[0];
    if (
      (first?.type === "heading" || first?.type === "paragraph") &&
      normalize(toString(first)) === normalize(title)
    ) {
      tree.children.shift();
    }
  };
}

export function ArticleMarkdown({ source, title }: { source: string; title: string }) {
  return (
    <div className="article-body">
      <Markdown
        skipHtml
        remarkPlugins={[remarkGfm, remarkMath, [omitRepeatedTitle, title]]}
        rehypePlugins={[[rehypeKatex, { output: "mathml" }]]}
        remarkRehypeOptions={{ footnoteLabelProperties: { className: [] } }}
        components={{ h1: "h2" }}
        urlTransform={(url, key) => {
          // Docs embeds figures as data URLs. Keep normal URL filtering for links and other images.
          if (key === "src" && /^data:image\/(png|jpeg|gif|webp);base64,/i.test(url)) return url;
          return defaultUrlTransform(url) || undefined;
        }}
      >
        {source}
      </Markdown>
    </div>
  );
}
