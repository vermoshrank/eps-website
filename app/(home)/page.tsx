/* Build the EPS homepage from the society's programs, announcements, media and joining information. */

import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { Icon } from "@/app/_components/icons";
import { SiteHeader } from "@/app/_components/site-header";
import { contacts } from "@/content/contacts";
import { announcements, instagramPosts, podcast } from "@/content/home";
import { Hero } from "./hero";
import SectionReveals from "./section-reveals";
import "./home.css";

// The program cards share one layout and use icon names from the Icon component.
const programs = [
  {
    name: "Academic Content",
    icon: "book",
    description: <>Read an article, <a className="inline-link" href="#podcast">listen to a podcast</a>, or take a side in a debate. Our educational posts unpack ideas one question at a time.</>,
  },
  {
    name: "Events",
    icon: "dice",
    description: "Play out a prisoner’s dilemma, try a social experiment, or join a debate. Our game nights and simulations put theory to the test.",
  },
  {
    name: "Research Lab",
    icon: "chart",
    description: "Explore economic consulting with mentors from Analysis Group. See how applied microeconomics helps answer questions about people and markets.",
  },
] as const;

// Link the footer wordmark back to the top of the homepage.
function Brand() {
  return (
    <a className="brand" href="#top" aria-label="UBC Economic theory & Philosophy Society, back to top">
      <Image src="/images/eps-mark.png" width={340} height={424} sizes="(max-width: 680px) 32px, 39px" alt="" />
      <span>UBC Economic theory<br />&amp; Philosophy Society</span>
    </a>
  );
}

// Link to the club's Instagram with a shared external-link icon.
function InstagramLink({ children }: { children: React.ReactNode }) {
  return <a className="text-link" href={contacts.instagram}>{children}<Icon name="external" size={15} /></a>;
}

// Point visitors to Instagram when there is no upcoming event to show.
function EventAnnouncements() {
  return <p>Our next event hasn’t been announced yet. Find dates and RSVP details on <a className="inline-link" href={contacts.instagram}>@epsubc</a>.</p>;
}

// Find the earliest event that has yet to start.
async function getNextEvent() {
  // Evaluate nonempty schedules at request time so a past event never stays featured.
  await connection();
  const now = Date.now();
  return announcements.events
    // Retain events that start now or in the future.
    .filter((event) => Date.parse(event.startsAt) >= now)
    // Sort by start time so the first result is the next event.
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))[0];
}

// Render the next event's details or the announcement fallback.
async function NextEvent() {
  const next = await getNextEvent();
  if (!next) return <EventAnnouncements />;

  // Show the event in Vancouver time regardless of the server's time zone.
  const dateTime = new Intl.DateTimeFormat("en-CA", {
    dateStyle: "full", timeStyle: "short", timeZone: "America/Vancouver",
  }).format(new Date(next.startsAt));
  return (
    <div className="event-details">
      <h3>{next.title}</h3>
      <p><time dateTime={next.startsAt}>{dateTime} (Vancouver time)</time><br />{next.location}</p>
      {next.rsvpUrl && <a className="text-link" href={next.rsvpUrl}>RSVP<Icon name="external" size={15} /></a>}
    </div>
  );
}

const questions = [
  { question: "How can I find an event?", answer: <><a className="inline-link" href="#events">Upcoming Events</a> lists our next confirmed event. We also share announcements, locations, and RSVP details on <a className="inline-link" href={contacts.instagram}>@epsubc</a>.</> },
  { question: "What does the Research Lab do?", answer: "Through our partnership with Analysis Group, students learn from mentors in economic consulting and explore how economists study individual choices, firms, and markets." },
  { question: "Where do you announce recruitment?", answer: <>We announce openings on <a className="inline-link" href={contacts.instagram}>Instagram</a>. Visit <a className="inline-link" href="#join">How to Join</a> for the application link when a cycle opens.</> },
];

// Assemble the public homepage with current event and recruitment information.
export default function Home() {
  const { recruitment } = announcements;
  return (
    <div id="top">
      <SiteHeader />

      {/* The skip link can focus main without adding it to the tab order. */}
      <main id="main" tabIndex={-1}>
        {/* Introduce EPS and initialize scroll reveals for the sections below. */}
        <Hero recruitmentOpen={Boolean(recruitment)} />
        <SectionReveals />

        {/* Club mission and discussion values. */}
        <section className="mission-band" id="mission" aria-labelledby="mission-heading">
          <div className="wrap mission-inner" data-reveal="">
            <h2 id="mission-heading">Our mission</h2>
            <p>We bring curious students together to ask how people make decisions, how institutions shape those choices, and what makes a society just. We start with ideas anyone can explore and make room to disagree with respect.</p>
          </div>
        </section>

        {/* Program overview. */}
        <section className="wrap programs section-space" id="programs" aria-labelledby="programs-heading">
          <h2 id="programs-heading" data-program-reveal="">What We Do</h2>
          <div className="program-grid">
            {/* Render a card for each program and link academic content to the archive. */}
            {programs.map((program) => (
              <article key={program.name} data-program-reveal="">
                <Icon name={program.icon} size={32} />
                <h3>{program.name}</h3><p>{program.description}</p>
                {program.name === "Academic Content" && (
                  <Link className="text-link program-articles-link" href="/articles">View all articles<Icon name="arrow" size={16} /></Link>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Upcoming event or announcement fallback. */}
        <section className="wrap events" id="events" aria-labelledby="events-heading">
          <div className="events-inner" data-reveal="">
            <div className="events-title"><Icon name="calendar" size={27} /><h2 id="events-heading">Upcoming Events</h2></div>
            {/* The calendar lookup can finish independently of the rest of the page. */}
            {announcements.events.length ? <Suspense fallback={<p>Checking the event calendar…</p>}><NextEvent /></Suspense> : <EventAnnouncements />}
          </div>
        </section>

        <section className="wrap podcast" id="podcast" aria-labelledby="podcast-heading">
          <div>
            <h2 id="podcast-heading">{podcast.title}</h2>
            <p>{podcast.description}</p>
            <a className="text-link" href={podcast.url} target="_blank" rel="noopener noreferrer">
              All episodes on Spotify<span className="sr-only"> in a new tab</span><Icon name="external" size={15} />
            </a>
          </div>
          <iframe
            title={`${podcast.title} podcast on Spotify`}
            src={podcast.embedUrl}
            width="100%"
            height="352"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          />
        </section>

        {/* Selected Instagram posts and the club profile link. */}
        <section className="wrap gallery section-space" id="instagram" aria-labelledby="instagram-heading">
          <div className="section-heading" data-reveal="">
            <h2 id="instagram-heading">From Our Instagram</h2>
            <InstagramLink>Follow @epsubc</InstagramLink>
          </div>
          <div className="post-grid">
            {/* Turn each thumbnail and caption into a link to its original post. */}
            {instagramPosts.map((post) => (
              <a className="post" key={post.url} href={post.url} data-reveal="">
                <div className="post-image">
                  <Image src={post.thumbnail} fill sizes="(max-width: 600px) 90vw, (max-width: 1250px) 30vw, 375px" alt="" />
                </div>
                <div className="post-caption">
                  <span className="post-category">{post.category}</span><Icon name="external" size={18} />
                  <h3>{post.title}</h3>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Common questions about events, research, and recruitment. */}
        <section className="faq-band" id="faq" aria-labelledby="faq-heading">
          <div className="wrap faq-inner">
            <h2 id="faq-heading" data-reveal="">Frequently asked<br className="desktop-break" /> questions</h2>
            {/* Render each answer in a keyboard-accessible native disclosure. */}
            <div className="questions" data-reveal="">{questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<span className="disclosure-icon"><Icon name="plus" size={17} /><Icon name="minus" size={17} /></span></summary>
                <div className="answer"><p>{answer}</p></div>
              </details>
            ))}</div>
          </div>
        </section>

        {/* The hero and this section share the same recruitment status. */}
        <section className="join-band" id="join" aria-labelledby="join-heading">
          <div className="wrap join-inner" data-reveal="">
            <h2 id="join-heading">How to Join</h2>
            <div><p>{recruitment?.description ?? "Applications are currently closed. We announce each new round on Instagram, along with open roles and how to apply."}</p>
              {recruitment
                ? <a className="button button-light" href={recruitment.applicationUrl}>Apply to EPS<Icon name="arrow" size={17} /></a>
                : <InstagramLink>Recruitment updates</InstagramLink>}
            </div>
          </div>
        </section>
      </main>

      {/* Contact links and site credit. */}
      <footer>
        <div className="wrap" data-reveal="">
          <div className="footer-main">
            <Brand />
            <div className="footer-links">
              <a href={contacts.instagram}>Instagram<Icon name="external" size={13} /></a>
              <a href={`mailto:${contacts.general}`}>{contacts.general}</a>
              <a href="#">Partner With Us<Icon name="arrow" size={14} /></a>
            </div>
          </div>
          <p className="credit">Built and Maintained by George Li, Website Director and Developer, 2026–2027.</p>
        </div>
      </footer>
    </div>
  );
}
