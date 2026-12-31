/* Present team members by portfolio with jump links to each section of the roster. */

import type { Metadata } from "next";
import { Icon } from "@/app/_components/icons";
import { SiteHeader } from "@/app/_components/site-header";
import { teamRoster, type TeamMember } from "@/content/team";
import { TeamHeadshot } from "./team-headshot";
import "./team.css";

export const metadata: Metadata = {
  title: "Meet the Team | UBC EPS",
  description: "Meet the students behind the UBC Economic Theory & Philosophy Society.",
};

// Display a group of team members with optional bios and profile links.
function MemberGrid({
  members,
  eagerHeadshotCount = 0,
}: {
  members: readonly TeamMember[];
  eagerHeadshotCount?: number;
}) {
  return (
    <ul className="team-grid" role="list">
      {members.map(({ name, role, headshot, bio, linkedIn }, index) => (
        <li key={name}>
          <TeamHeadshot name={name} src={headshot} eager={index < eagerHeadshotCount} />
          <div className="team-name">
            <h3>{name}</h3>
            {linkedIn && (
              <a
                className="team-link"
                href={linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn profile for ${name} (opens in a new tab)`}
              >
                <Icon name="linkedin" size={24} />
              </a>
            )}
          </div>
          <p className="team-role">{role}</p>
          {bio && <p className="team-bio">{bio}</p>}
        </li>
      ))}
    </ul>
  );
}

// Organize the current team roster by portfolio.
export default function TeamPage() {
  const { academicYear, sections } = teamRoster;

  return (
    <>
      <SiteHeader page="team" />
      <main className="team-main" id="main" tabIndex={-1}>
        {/* Roster title and academic year. */}
        <header className="team-intro">
          <div className="wrap">
            <h1>Meet the Team</h1>
            <p>{academicYear} academic year</p>
          </div>
        </header>

        <div className="wrap">
          {/* Jump links for the team portfolios. */}
          <nav className="team-jumps" aria-label="Team portfolios">
            <ul role="list">
              {/* Link each portfolio name to its roster heading. */}
              {sections.map(({ id, name }) => (
                <li key={id}><a href={`#${id}`}>{name}</a></li>
              ))}
            </ul>
          </nav>

          {sections.map(({ id, name, members, eagerHeadshotCount }) => (
            <section className="team-section" key={id} aria-labelledby={id}>
              <h2 id={id} tabIndex={-1}>{name}</h2>
              <MemberGrid members={members} eagerHeadshotCount={eagerHeadshotCount} />
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
