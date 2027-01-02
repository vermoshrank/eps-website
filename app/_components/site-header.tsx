/* Assemble the shared EPS masthead with a skip link, site navigation and Instagram link. */

import Image from "next/image";
import Link from "next/link";
import { contacts } from "@/content/contacts";
import { HomeNavigation } from "./home-navigation";
import { Icon } from "./icons";
import { StickyMasthead } from "./sticky-masthead";
import "./site-header.css";

// Render shared navigation with the current page identified.
export function SiteHeader({ page = "home" }: { page?: "home" | "articles" | "team" }) {
  const home = page === "home" ? "" : "/";
  return (
    <>
      {/* Let keyboard users jump past the navigation. */}
      <a className="skip-link" href="#main">Skip to content</a>
      <StickyMasthead>
        <div className="wrap masthead-inner">
          {/* Link the club mark and wordmark to the homepage. */}
          <Link className="masthead-brand" href={home || "#top"} aria-label="EPS Economic theory & Philosophy Society at UBC, home">
            <Image src="/images/eps-mark.png" alt="" width={40} height={44} unoptimized />
            <span className="masthead-wordmark" aria-hidden="true">EPS</span>{" "}
            <span className="masthead-brand-name" aria-hidden="true">Economic theory &amp; <br />Philosophy Society</span>
          </Link>
          {/* Internal links for the three main areas of the site. */}
          <nav aria-label="Main navigation">
            <HomeNavigation isHome={page === "home"} />
            <Link className="nav-control" href="/articles" aria-current={page === "articles" ? "location" : undefined}>Articles</Link>
            <Link className="nav-control" href="/team" aria-current={page === "team" ? "page" : undefined}>Team</Link>
          </nav>
          {/* External link to the club's Instagram profile. */}
          <a className="header-instagram" href={contacts.instagram} aria-label="EPS on Instagram">
            <Icon name="instagram" size={17} /><span>Instagram</span><Icon name="external" size={13} />
          </a>
        </div>
      </StickyMasthead>
    </>
  );
}
