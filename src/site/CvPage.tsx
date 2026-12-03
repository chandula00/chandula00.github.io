import { useEffect, type ReactNode } from "react";
import { personalInfo, publications, skills } from "../data/portfolio";
import {
  cvAwards,
  cvEducation,
  cvExtraSkills,
  cvIndustry,
  cvProjects,
  cvPublicationGroups,
  cvReferences,
  cvResearch,
  cvService,
  cvTeaching,
  cvTraining,
} from "../data/cv";
import type { CvEntry, Publication } from "../types";
import { pageHref } from "./router";
import { CvIcon, ExternalLink, MailIcon, PageHeader, PinIcon } from "./ui";
import { highlightSelf, paperLinkLabel, renderEmphasis, scrollToId } from "./format";
import s from "../AppAcademic.module.scss";

/** Sections in page order; the ids are also the #/cv/<id> deep links. */
const SECTIONS = [
  { id: "contact", label: "Contact" },
  { id: "interests", label: "Interests" },
  { id: "education", label: "Education" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "awards", label: "Awards" },
  { id: "teaching", label: "Teaching" },
  { id: "industry", label: "Industry" },
  { id: "projects", label: "Projects" },
  { id: "training", label: "Training" },
  { id: "skills", label: "Skills" },
  { id: "service", label: "Service" },
  { id: "references", label: "References" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const sectionDomId = (id: string) => `cv-${id}`;

function CvCard({ id, title, children }: { id: SectionId; title: string; children: ReactNode }) {
  return (
    <section id={sectionDomId(id)} className={s.cvCard} aria-labelledby={`${sectionDomId(id)}-title`}>
      <h2 id={`${sectionDomId(id)}-title`} className={s.cvCardTitle}>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Left column: the date badge and, when known, where it happened. */
function When({ date, place, pin = true }: { date: string; place?: string; pin?: boolean }) {
  return (
    <div className={s.cvWhen}>
      <span className={s.cvBadge}>{date}</span>
      {place && (
        <span className={s.cvPlace}>
          {pin && <PinIcon />}
          {place}
        </span>
      )}
    </div>
  );
}

function CvRow({ entry }: { entry: CvEntry }) {
  return (
    <li className={s.cvRow}>
      <When date={entry.date} place={entry.location} />
      <div className={s.cvBody}>
        <h3 className={s.cvTitle}>
          {entry.url ? <ExternalLink href={entry.url}>{entry.title}</ExternalLink> : entry.title}
        </h3>
        {entry.org && (
          <p className={s.cvOrg}>
            {entry.orgUrl ? <ExternalLink href={entry.orgUrl}>{entry.org}</ExternalLink> : entry.org}
          </p>
        )}
        {entry.notes?.map((note) => (
          <p key={note} className={s.cvNote}>
            {note}
          </p>
        ))}
        {entry.courseGroups?.map((group) => (
          <div key={group.label} className={s.cvCourses}>
            <p className={s.cvCoursesLabel}>{group.label}</p>
            <ul>
              {group.courses.map((course) => (
                <li key={course.code}>
                  <code>{course.code}</code>
                  <span>
                    {course.name}
                    {course.when && <span className={s.cvCourseWhen}>{course.when}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {entry.points && (
          <ul className={s.points}>
            {entry.points.map((point, i) => (
              <li key={i}>{renderEmphasis(point)}</li>
            ))}
          </ul>
        )}
        {entry.tools && (
          <p className={s.cvTools}>
            <span>Tools</span> {entry.tools.join(", ")}
          </p>
        )}
        {entry.links && (
          <p className={s.entryLinks}>
            {entry.links.map((link) => (
              <ExternalLink key={link.url} href={link.url}>
                {link.label}
              </ExternalLink>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

function CvList({ entries }: { entries: CvEntry[] }) {
  return (
    <ul className={s.cvList}>
      {entries.map((entry) => (
        <CvRow key={entry.id} entry={entry} />
      ))}
    </ul>
  );
}

function PublicationRow({ label, pub }: { label: string; pub: Publication }) {
  return (
    <li className={s.cvRow}>
      <When date={label} place={pub.year} pin={false} />
      <div className={s.cvBody}>
        <h3 className={s.cvTitle}>
          {pub.url ? <ExternalLink href={pub.url}>{pub.title}</ExternalLink> : pub.title}
        </h3>
        <p className={s.cvAuthors}>{highlightSelf(pub.authors)}</p>
        <p className={s.cvVenue}>{pub.venue}</p>
        {pub.status && <p className={s.cvNote}>{pub.status}</p>}
        {pub.award && <p className={s.award}>{pub.award}</p>}
        <p className={s.entryLinks}>
          {pub.url && <ExternalLink href={pub.url}>{paperLinkLabel(pub.url)}</ExternalLink>}
          {pub.codeUrl && <ExternalLink href={pub.codeUrl}>Code</ExternalLink>}
          {pub.webUrl && <ExternalLink href={pub.webUrl}>Project page</ExternalLink>}
        </p>
      </div>
    </li>
  );
}

const publicationById = new Map(publications.map((pub) => [pub.id, pub]));

export function CvPage({ item }: { item?: string }) {
  // #/cv/teaching (from the section links) scrolls to that section.
  useEffect(() => {
    if (!item) return;
    requestAnimationFrame(() => scrollToId(sectionDomId(item)));
  }, [item]);

  const site = "https://chandula00.github.io/";

  return (
    <div className={s.cv}>
      <PageHeader
        title="CV"
        intro={`My full record of education, research, publications, teaching and service. Last updated ${personalInfo.lastUpdated}.`}
      />
      <div className={s.actions}>
        <ExternalLink href={personalInfo.resumeUrl}>
          <CvIcon />
          Download PDF
        </ExternalLink>
        <a href={`mailto:${personalInfo.academicEmail}`}>
          <MailIcon />
          Email me
        </a>
      </div>

      <nav className={s.cvNav} aria-label="CV sections">
        {SECTIONS.map((section) => (
          <a
            key={section.id}
            href={pageHref("cv", section.id)}
            onClick={() => scrollToId(sectionDomId(section.id))}
          >
            {section.label}
          </a>
        ))}
      </nav>

      <CvCard id="contact" title="Contact information">
        <table className={s.cvTable}>
          <tbody>
            <tr>
              <th scope="row">Name</th>
              <td>{personalInfo.name}</td>
            </tr>
            <tr>
              <th scope="row">Full name</th>
              <td>{personalInfo.fullName}</td>
            </tr>
            <tr>
              <th scope="row">Position</th>
              <td>
                {personalInfo.positions.map((position) => (
                  <span key={position.role} className={s.cvLine}>
                    {position.role},{" "}
                    {position.url ? (
                      <ExternalLink href={position.url}>{position.org}</ExternalLink>
                    ) : (
                      position.org
                    )}
                  </span>
                ))}
              </td>
            </tr>
            <tr>
              <th scope="row">Email</th>
              <td>
                <span className={s.cvLine}>
                  <a href={`mailto:${personalInfo.academicEmail}`}>{personalInfo.academicEmail}</a>{" "}
                  (university)
                </span>
                <span className={s.cvLine}>
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a> (personal)
                </span>
              </td>
            </tr>
            <tr>
              <th scope="row">Location</th>
              <td>{personalInfo.location}</td>
            </tr>
            <tr>
              <th scope="row">Website</th>
              <td>
                <ExternalLink href={site}>chandula00.github.io</ExternalLink>
              </td>
            </tr>
            <tr>
              <th scope="row">Profiles</th>
              <td>
                <ExternalLink href={personalInfo.github}>GitHub</ExternalLink>
                {", "}
                <ExternalLink href={personalInfo.linkedin}>LinkedIn</ExternalLink>
                {", "}
                <ExternalLink href={personalInfo.titleUrl}>MARC profile</ExternalLink>
                {", "}
                <ExternalLink href={personalInfo.departmentProfile}>Student profile</ExternalLink>
              </td>
            </tr>
          </tbody>
        </table>
      </CvCard>

      <CvCard id="interests" title="Research interests">
        <div className={s.cvProse}>
          {personalInfo.researchStatement.map((para, i) => (
            <p key={i}>{renderEmphasis(para)}</p>
          ))}
          <p className={s.cvTools}>
            <span>Keywords</span> {personalInfo.researchInterests.join(", ")}
          </p>
        </div>
      </CvCard>

      <CvCard id="education" title="Education">
        <CvList entries={cvEducation} />
      </CvCard>

      <CvCard id="research" title="Research experience">
        <CvList entries={cvResearch} />
      </CvCard>

      <CvCard id="publications" title="Publications">
        {cvPublicationGroups.map((group) => (
          <div key={group.title} className={s.cvGroup}>
            <h3 className={s.groupTitle}>{group.title}</h3>
            <ul className={s.cvList}>
              {group.items.map(({ label, id }) => {
                const pub = publicationById.get(id);
                return pub ? <PublicationRow key={id} label={label} pub={pub} /> : null;
              })}
            </ul>
          </div>
        ))}
      </CvCard>

      <CvCard id="awards" title="Honors and awards">
        <CvList entries={cvAwards} />
      </CvCard>

      <CvCard id="teaching" title="Teaching experience">
        <CvList entries={cvTeaching} />
      </CvCard>

      <CvCard id="industry" title="Industry experience">
        <CvList entries={cvIndustry} />
      </CvCard>

      <CvCard id="projects" title="Other projects">
        <CvList entries={cvProjects} />
      </CvCard>

      <CvCard id="training" title="Training and certificates">
        <CvList entries={cvTraining} />
      </CvCard>

      <CvCard id="skills" title="Technical skills">
        <dl className={s.skills}>
          {[...skills, ...cvExtraSkills].map((group) => (
            <div key={group.category} className={s.skillRow}>
              <dt>{group.category}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </CvCard>

      <CvCard id="service" title="Service, leadership and activities">
        <CvList entries={cvService} />
      </CvCard>

      <CvCard id="references" title="References">
        <ul className={s.cvRefs}>
          {cvReferences.map((ref) => (
            <li key={ref.email}>
              <h3 className={s.cvTitle}>
                {ref.url ? <ExternalLink href={ref.url}>{ref.name}</ExternalLink> : ref.name}
              </h3>
              <p className={s.cvNote}>{ref.credentials}</p>
              {ref.roles.map((role) => (
                <p key={role} className={s.cvRefRole}>
                  {role}
                </p>
              ))}
              <p className={s.cvRefMail}>
                <a href={`mailto:${ref.email}`}>{ref.email}</a>
              </p>
            </li>
          ))}
        </ul>
      </CvCard>
    </div>
  );
}
