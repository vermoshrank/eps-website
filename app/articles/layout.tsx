/* Give the archive and article reader a shared header, stylesheet and skip-link target. */

import { SiteHeader } from "@/app/_components/site-header";
import "./articles.css";

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader page="articles" />
      <main className="wrap articles-main" id="main" tabIndex={-1}>{children}</main>
    </>
  );
}
