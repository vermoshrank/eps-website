import type { Metadata } from "next";
import { teamRoster, type TeamMember } from "@/content/team";
import { SiteHeader } from "../site-header";
import { TeamHeadshot } from "./team-headshot";
import "./team.css";

export const metadata: Metadata = {
  title: "Meet the Team | UBC EPS",
  description: "Meet the students behind the UBC Economic Theory & Philosophy Society.",
};

function MemberGrid({
  members,
  featured = false,
}: {
  members: readonly TeamMember[];
  featured?: boolean;
}) {
  return (
    <ul className={featured ? "team-grid team-grid-featured" : "team-grid"} role="list">
      {members.map(({ name, role, headshot, bio, linkedIn }) => (
        <li key={name}>
          <TeamHeadshot name={name} src={headshot} eager={featured} />
          <h3>{name}</h3>
          <p className="team-role">{role}</p>
          {bio && <p className="team-bio">{bio}</p>}
          {linkedIn && (
            <a className="team-link inline-link" href={linkedIn} aria-label={`LinkedIn profile for ${name}`}>
              LinkedIn
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function TeamPage() {
  const { academicYear, sections } = teamRoster;

  return (
    <>
      <SiteHeader page="team" />
      <main className="team-main" id="main" tabIndex={-1}>
        <header className="team-intro">
          <div className="wrap">
            <h1>Meet the Team</h1>
            <p>{academicYear} academic year</p>
          </div>
        </header>

        <div className="wrap">
          <nav className="team-jumps" aria-label="Team portfolios">
            <ul role="list">
              {sections.map(({ id, name }) => (
                <li key={id}><a href={`#${id}`}>{name}</a></li>
              ))}
            </ul>
          </nav>

          {sections.map(({ id, name, members, featuredCount = 0 }) => (
            <section className="team-section" key={id} aria-labelledby={id}>
              <h2 id={id} tabIndex={-1}>{name}</h2>
              <div className="team-members">
                {featuredCount > 0 && <MemberGrid members={members.slice(0, featuredCount)} featured />}
                {members.length > featuredCount && <MemberGrid members={members.slice(featuredCount)} />}
              </div>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
