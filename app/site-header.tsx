import Image from "next/image";
import Link from "next/link";
import { contacts } from "./home-content";
import { Icon } from "./icons";
import { StickyMasthead } from "./sticky-masthead";
import "./masthead-brand.css";

export function SiteHeader({ page = "home" }: { page?: "home" | "articles" | "team" }) {
  const home = page === "home" ? "" : "/";
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <StickyMasthead>
        <div className="wrap masthead-inner">
          <Link className="masthead-brand" href={home || "#top"} aria-label="UBC Economic theory & Philosophy Society home">
            <Image src="/images/eps-mark.png" alt="" width={40} height={44} unoptimized />
            <span className="masthead-wordmark" aria-hidden="true">EPS</span>
            <span className="masthead-brand-name" aria-hidden="true">Economic theory &amp;<br />Philosophy Society</span>
          </Link>
          <nav aria-label="Main navigation">
            <a href={home + "#mission"}>About</a>
            <a href={home + "#programs"}>What We Do</a>
            <Link href="/articles" aria-current={page === "articles" ? "location" : undefined}>Articles</Link>
            <a href={home + "#events"}>Events</a>
            <Link href="/team" aria-current={page === "team" ? "page" : undefined}>Team</Link>
            <a href={home + "#faq"}>FAQ</a>
          </nav>
          <a className="header-instagram" href={contacts.instagram} aria-label="EPS on Instagram">
            <Icon name="instagram" size={17} /><span>Instagram</span><Icon name="external" size={13} />
          </a>
        </div>
      </StickyMasthead>
    </>
  );
}
