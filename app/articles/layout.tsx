import { SiteHeader } from "@/app/_components/site-header";
import "./articles.css";

// Give the archive and article reader a shared header and skip-link target.
export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader page="articles" />
      <main className="wrap articles-main" id="main" tabIndex={-1}>{children}</main>
    </>
  );
}
