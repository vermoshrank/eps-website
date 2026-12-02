import { SiteHeader } from "../site-header";
import "./articles.css";

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader page="articles" />
      <main className="wrap articles-main" id="main" tabIndex={-1}>{children}</main>
    </>
  );
}
