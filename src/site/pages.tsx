import { useCallback, useEffect, useState } from "react";
import {
  personalInfo,
  research,
  researchAreas,
  news,
  publications,
  projects,
  experience,
  education,
  achievements,
  certificates,
  skills,
} from "../data/portfolio";
import type { Publication, ResearchItem } from "../types";
import { pageHref, useExpandAll } from "./router";
import {
  CvIcon,
  Entry,
  ExternalArrowIcon,
  ExternalLink,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MoreToggle,
  PageHeader,
  SectionTitle,
} from "./ui";
import {
  highlightSelf,
  paperLinkLabel,
  renderEmphasis,
  scrollToId,
  withPeriod,
} from "./format";
import { ProjectCover } from "./covers";
import { HeroDoodles } from "./doodles";
import s from "../AppAcademic.module.scss";

const researchItems = research.flatMap((theme) => theme.items);

const otherProjects = projects.filter(
  (p) => p.category !== "Single-Cell Genomics" && p.category !== "Biomedical Imaging"
);

function useOpenSet(allIds: string[]) {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const setAll = useCallback(
    (value: boolean) => setOpen(value ? new Set(allIds) : new Set()),
    [allIds]
  );
  useExpandAll(setAll);

  return { open, setOpen, toggle };
}

/* About ------------------------------------------------------------------- */

export function AboutPage() {
  return (
    <div className={s.about}>
      <HeroDoodles />
      <div className={s.aboutIntro}>
        <h1 className={s.name} tabIndex={-1} data-page-title>
          {personalInfo.name}
        </h1>
        <p className={s.role}>
          <ExternalLink href={personalInfo.titleUrl} className={s.orgLink}>
            {personalInfo.title}
            <ExternalArrowIcon />
          </ExternalLink>
        </p>
        <p className={s.place}>{personalInfo.location}</p>
      </div>

      <aside className={s.profile} aria-label="Position and contact">
        <img
          src={personalInfo.image}
          alt={`Portrait of ${personalInfo.name}`}
          width={480}
          height={480}
          className={s.photo}
        />
        <div className={s.card}>
          {personalInfo.positions.map((position) => (
            <div key={position.role} className={s.cardBlock}>
              <p className={s.cardRole}>{position.role}</p>
              <p className={s.cardOrg}>
                {position.url ? (
                  <ExternalLink href={position.url} className={s.orgLink}>
                    {position.org}
                    <ExternalArrowIcon />
                  </ExternalLink>
                ) : (
                  position.org
                )}
              </p>
            </div>
          ))}
          <ul className={s.cardLinks}>
            <li>
              <a href={`mailto:${personalInfo.academicEmail}`}>
                <MailIcon />
                {personalInfo.academicEmail}
              </a>
            </li>
            <li>
              <a href={`mailto:${personalInfo.email}`}>
                <MailIcon />
                {personalInfo.email}
              </a>
            </li>
            <li>
              <ExternalLink href={personalInfo.resumeUrl}>
                <CvIcon />
                CV (PDF)
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={personalInfo.github}>
                <GitHubIcon />
                GitHub
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={personalInfo.linkedin}>
                <LinkedInIcon />
                LinkedIn
              </ExternalLink>
            </li>
          </ul>
        </div>
      </aside>

      <div className={s.aboutBody}>
        <div className={s.bio}>
          {personalInfo.researchStatement.map((paragraph, i) => (
            <p key={i}>{renderEmphasis(paragraph)}</p>
          ))}
          <p>
            {personalInfo.intro} {personalInfo.outlook}
          </p>
        </div>

        <section className={s.aboutSection} aria-labelledby="areas-title">
          <SectionTitle id="areas-title">Research areas</SectionTitle>
          <ul className={s.areaChips}>
            {researchAreas.map((area) => (
              <li key={area.name}>
                <a
                  href={area.project ? pageHref("projects", area.project) : pageHref("projects")}
                  className={s.areaChip}
                  title={area.note}
                >
                  {area.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.aboutSection} aria-labelledby="current-title">
          <SectionTitle id="current-title">Current research</SectionTitle>
          <ul className={s.highlights}>
            {researchItems.map((item) => (
              <li key={item.id}>
                <a href={pageHref("projects", item.id)} className={s.highlightName}>
                  {item.name}
                </a>
                <span className={s.highlightSubtitle}>{item.subtitle}</span>
                <p className={s.highlightStatus}>
                  {item.status}
                  {item.award && <span className={s.award}>{item.award}</span>}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.aboutSection} aria-labelledby="latest-title">
          <SectionTitle id="latest-title">Latest news</SectionTitle>
          <ul className={s.entries}>
            {news.slice(0, 3).map((item) => (
              <Entry key={item.id} date={item.date} title={item.title} />
            ))}
          </ul>
          <p className={s.seeAll}>
            <a href={pageHref("news")}>All news</a>
          </p>
        </section>
      </div>
    </div>
  );
}

/* News -------------------------------------------------------------------- */

export function NewsPage() {
  const years = [...new Set(news.map((item) => item.date.slice(-4)))];

  return (
    <>
      <PageHeader
        title="News"
        intro="Updates on my research, publications and positions."
      />
      {years.map((year) => (
        <section key={year} className={s.section} aria-labelledby={`news-${year}`}>
          <SectionTitle id={`news-${year}`}>{year}</SectionTitle>
          <ul className={s.entries}>
            {news
              .filter((item) => item.date.endsWith(year))
              .map((item) => (
                <Entry key={item.id} date={item.date.replace(/\s?\d{4}$/, "")} title={item.title}>
                  {item.description && <p className={s.entryText}>{item.description}</p>}
                  {(item.url || item.links?.length) && (
                    <p className={s.entryLinks}>
                      {item.url && (
                        <ExternalLink href={item.url}>{item.urlLabel ?? "Link"}</ExternalLink>
                      )}
                      {item.links?.map((link) => (
                        <ExternalLink key={link.url} href={link.url}>
                          {link.label}
                        </ExternalLink>
                      ))}
                    </p>
                  )}
                </Entry>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}

/* Publications ------------------------------------------------------------ */

function PublicationEntry({
  pub,
  open,
  onToggle,
}: {
  pub: Publication;
  open: boolean;
  onToggle: () => void;
}) {
  const summaryId = `${pub.id}-summary`;
  return (
    <li className={s.pub}>
      <p className={s.pubTitle}>
        {pub.url ? <ExternalLink href={pub.url}>{pub.title}</ExternalLink> : pub.title}
      </p>
      <p className={s.pubSource}>
        {highlightSelf(pub.authors)} – {pub.venue}
      </p>
      {(pub.status || pub.award) && (
        <p className={s.pubNotes}>
          {pub.award && <span className={s.award}>{pub.award}</span>}
          {pub.status && <span>{pub.status}</span>}
        </p>
      )}
      <p className={s.actions}>
        <MoreToggle
          open={open}
          controls={summaryId}
          label={pub.title}
          onToggle={onToggle}
        />
        {pub.url && <ExternalLink href={pub.url}>{paperLinkLabel(pub.url)}</ExternalLink>}
        {pub.codeUrl && <ExternalLink href={pub.codeUrl}>Code</ExternalLink>}
        {pub.webUrl && <ExternalLink href={pub.webUrl}>Project page</ExternalLink>}
      </p>
      <ul id={summaryId} className={s.details} hidden={!open}>
        {pub.description.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </li>
  );
}

const pubIds = publications.map((p) => p.id);

export function PublicationsPage() {
  const { open, toggle } = useOpenSet(pubIds);
  const published = publications.filter((p) => !p.status);
  const inProgress = publications.filter((p) => p.status);

  const list = (items: Publication[]) => (
    <ol className={s.pubs}>
      {items.map((pub) => (
        <PublicationEntry
          key={pub.id}
          pub={pub}
          open={open.has(pub.id)}
          onToggle={() => toggle(pub.id)}
        />
      ))}
    </ol>
  );

  return (
    <>
      <PageHeader
        title="Publications"
        intro="Peer-reviewed papers first, then work under review or in preparation. Use more on any entry for a short summary."
      />
      <section className={s.section} aria-labelledby="pubs-published">
        <SectionTitle id="pubs-published">Peer-reviewed</SectionTitle>
        {list(published)}
      </section>
      <section className={s.section} aria-labelledby="pubs-progress">
        <SectionTitle id="pubs-progress">Under review and in preparation</SectionTitle>
        {list(inProgress)}
      </section>
    </>
  );
}

/* Projects ---------------------------------------------------------------- */

function ResearchEntry({
  item,
  open,
  onToggle,
}: {
  item: ResearchItem;
  open: boolean;
  onToggle: () => void;
}) {
  const detailsId = `${item.id}-details`;
  const hasDetails = Boolean(item.details?.length);

  return (
    <article id={`project-${item.id}`} className={s.work}>
      <ProjectCover id={item.id} />
      <div className={s.workBody}>
        <h3 className={s.workTitle}>
          <span className={s.workName}>{item.name}</span>
          <span className={s.workSubtitle}>{item.subtitle}</span>
        </h3>
        <p className={s.workStatus}>
          {item.status}
          {item.award && <span className={s.award}>{item.award}</span>}
        </p>
        <p className={s.workSummary}>{item.summary}</p>
        {item.result && <p className={s.workResult}>{item.result}</p>}

        {(hasDetails || item.links?.length) && (
          <p className={s.actions}>
            {hasDetails && (
              <MoreToggle
                open={open}
                controls={detailsId}
                label={item.name}
                onToggle={onToggle}
              />
            )}
            {item.links?.map((link) => (
              <ExternalLink key={link.url} href={link.url}>
                {link.label}
              </ExternalLink>
            ))}
          </p>
        )}

        {hasDetails && (
          <ul id={detailsId} className={s.details} hidden={!open}>
            {item.details!.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

const expandableIds = researchItems.filter((i) => i.details?.length).map((i) => i.id);

export function ProjectsPage({ item }: { item?: string }) {
  const { open, setOpen, toggle } = useOpenSet(expandableIds);

  // #/projects/absorb (or `cat absorb`) opens that project and scrolls to it.
  useEffect(() => {
    if (!item) return;
    setOpen((prev) => new Set(prev).add(item));
    requestAnimationFrame(() => scrollToId(`project-${item}`));
  }, [item, setOpen]);

  return (
    <>
      <PageHeader
        title="Projects"
        intro="Research projects grouped by theme, then earlier engineering projects. Use more on a project for the method and details."
      />
      {research.map((theme) => (
        <section key={theme.id} className={`${s.section} ${s.sectionWide}`} aria-labelledby={`theme-${theme.id}`}>
          <SectionTitle id={`theme-${theme.id}`}>{theme.title}</SectionTitle>
          {theme.items.map((entry) => (
            <ResearchEntry
              key={entry.id}
              item={entry}
              open={open.has(entry.id)}
              onToggle={() => toggle(entry.id)}
            />
          ))}
        </section>
      ))}

      <section className={`${s.section} ${s.sectionWide}`} aria-labelledby="theme-other">
        <SectionTitle id="theme-other">Earlier engineering projects</SectionTitle>
        {otherProjects.map((project) => (
          <article key={project.id} className={s.work}>
            <ProjectCover id={project.cover} />
            <div className={s.workBody}>
              <h3 className={s.workTitle}>
                <span className={s.workName}>{project.title}</span>
                {project.category && (
                  <span className={s.workSubtitle}>{project.category}</span>
                )}
              </h3>
              <p className={s.workSummary}>{project.description}</p>
              <p className={s.workTech}>{project.technologies.join(", ")}</p>
              <p className={s.actions}>
                {project.githubUrl && <ExternalLink href={project.githubUrl}>Code</ExternalLink>}
                {project.liveUrl && (
                  <ExternalLink href={project.liveUrl}>Project page</ExternalLink>
                )}
              </p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

/* Teaching ---------------------------------------------------------------- */

export function TeachingPage() {
  const roles = experience.filter((exp) => exp.kind === "teaching");
  return (
    <>
      <PageHeader
        title="Teaching"
        intro="I have taught in the Department of Computer Engineering, University of Peradeniya, since 2023: first as an undergraduate teaching assistant, then as a graduate teaching assistant and temporary instructor."
      />
      <section className={s.section} aria-labelledby="teaching-roles">
        <SectionTitle id="teaching-roles">Roles and courses</SectionTitle>
        <ul className={s.entries}>
          {roles.map((exp) => (
            <Entry
              key={exp.id}
              date={exp.duration}
              title={exp.position}
              meta={exp.url ? <ExternalLink href={exp.url}>{exp.company}</ExternalLink> : exp.company}
            >
              <ul className={s.points}>
                {exp.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </Entry>
          ))}
        </ul>
      </section>
    </>
  );
}

/* Awards ------------------------------------------------------------------ */

export function AwardsPage() {
  return (
    <>
      <PageHeader
        title="Awards"
        intro="Research awards, programming competition results, and formal training."
      />
      <section className={s.section} aria-labelledby="awards-list">
        <SectionTitle id="awards-list">Awards and competitions</SectionTitle>
        <ul className={s.entries}>
          {achievements.map((award) => {
            const note = (award.description ?? "").split(" | ").join(". ");
            return (
              <Entry
                key={award.id}
                date={award.date}
                title={
                  award.url ? (
                    <ExternalLink href={award.url}>{award.title}</ExternalLink>
                  ) : (
                    award.title
                  )
                }
                meta={award.organization}
              >
                {note && <p className={s.entryText}>{withPeriod(note)}</p>}
              </Entry>
            );
          })}
        </ul>
      </section>

      <section className={s.section} aria-labelledby="training-list">
        <SectionTitle id="training-list">Training and certificates</SectionTitle>
        <ul className={s.entries}>
          {certificates.map((cert) => (
            <Entry
              key={cert.id}
              date={cert.date}
              title={
                cert.url ? <ExternalLink href={cert.url}>{cert.title}</ExternalLink> : cert.title
              }
              meta={cert.issuer}
            >
              {cert.description && <p className={s.entryText}>{cert.description}</p>}
            </Entry>
          ))}
        </ul>
      </section>
    </>
  );
}

/* CV ---------------------------------------------------------------------- */

const POSITION_GROUPS = [
  { kind: "research", label: "Research" },
  { kind: "teaching", label: "Teaching" },
  { kind: "industry", label: "Industry" },
  { kind: "service", label: "Service" },
] as const;

export function CvPage() {
  return (
    <>
      <PageHeader
        title="CV"
        intro={
          <>
            Positions, education and skills. The full CV is also available as a{" "}
            <ExternalLink href={personalInfo.resumeUrl}>PDF</ExternalLink>.
          </>
        }
      />

      <section className={s.section} aria-labelledby="cv-positions">
        <SectionTitle id="cv-positions">Positions</SectionTitle>
        {POSITION_GROUPS.map((group) => {
          const entries = experience.filter((exp) => exp.kind === group.kind);
          if (entries.length === 0) return null;
          return (
            <div key={group.kind} className={s.group}>
              <h3 className={s.groupTitle}>{group.label}</h3>
              <ul className={s.entries}>
                {entries.map((exp) => (
                  <Entry
                    key={exp.id}
                    date={exp.duration}
                    title={exp.position}
                    meta={
                      exp.url ? (
                        <ExternalLink href={exp.url}>{exp.company}</ExternalLink>
                      ) : (
                        exp.company
                      )
                    }
                  >
                    <ul className={s.points}>
                      {exp.description.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </Entry>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      <section className={s.section} aria-labelledby="cv-education">
        <SectionTitle id="cv-education">Education</SectionTitle>
        <ul className={s.entries}>
          {education.map((edu) => (
            <Entry key={edu.id} date={edu.duration} title={edu.degree} meta={edu.institution}>
              {edu.description && (
                <ul className={s.facts}>
                  {edu.description.split("\n").map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
              {edu.url && (
                <p className={s.entryLinks}>
                  <ExternalLink href={edu.url}>{edu.urlLabel ?? "Details"}</ExternalLink>
                </p>
              )}
            </Entry>
          ))}
        </ul>
      </section>

      <section className={s.section} aria-labelledby="cv-skills">
        <SectionTitle id="cv-skills">Technical skills</SectionTitle>
        <dl className={s.skills}>
          {skills.map((group) => (
            <div key={group.category} className={s.skillRow}>
              <dt>{group.category}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
