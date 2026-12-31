/* Introduce EPS and adapt the hero's join link to the current recruitment status. */

import { HeroArt } from "./hero-art";
import "./hero.css";

export function Hero({ recruitmentOpen }: { recruitmentOpen: boolean }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        {/* University affiliation, society name, and introduction. */}
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span className="rule" />University of British Columbia</p>
          {/* Explicit spaces keep the words separated in the heading's text. */}
          <h1 id="hero-title">
            <span>Economic theory</span>{" "}
            <span className="hero-title-gold">&amp; Philosophy</span>{" "}
            <span className="hero-title-accent">Society</span>
          </h1>
          <p className="hero-description">Intellectually-driven student society focused on exploring and exchanging ideas.</p>
          {/* Shortcuts to joining the society and exploring its programs. */}
          <div className="hero-actions">
            <a className="button light-button" href="#join">{recruitmentOpen ? "Apply" : "How to Join"}</a>
            <a className="text-link" href="#programs">Explore EPS</a>
          </div>
        </div>
        {/* Sculpture and orbit diagrams. */}
        <HeroArt />
      </div>
    </section>
  );
}
