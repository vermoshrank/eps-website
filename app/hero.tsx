import { HeroArt } from "./hero-art";
import "./hero.css";

export function Hero({ recruitmentOpen }: { recruitmentOpen: boolean }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker"><span className="rule" />University of British Columbia</p>
          {/* Explicit spaces keep the words separated in the heading's text. */}
          <h1 id="hero-title">
            <span>How do we</span>{" "}
            <span>decide what</span>{" "}
            <span className="hero-title-accent">matters?</span>
          </h1>
          <p className="hero-description">The UBC Economic theory &amp; Philosophy Society is a student community exploring the ideas behind the choices we make.</p>
          <div className="hero-actions">
            <a className="button light-button" href="#join">{recruitmentOpen ? "Apply" : "How to Join"}</a>
            <a className="text-link" href="#programs">Explore EPS</a>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}
