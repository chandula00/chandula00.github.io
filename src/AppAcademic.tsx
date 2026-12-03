import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { personalInfo, research } from "./data/portfolio";
import { CommandLine } from "./site/CommandLine";
import type { Command } from "./site/CommandLine";
import {
  AboutPage,
  AwardsPage,
  NewsPage,
  ProjectsPage,
  PublicationsPage,
  TeachingPage,
} from "./site/pages";
import { CvPage } from "./site/CvPage";
import { PAGES, broadcastExpand, navigate, pageHref, useRoute } from "./site/router";
import type { PageId } from "./site/router";
import { ExternalLink, MoonIcon, SearchIcon, SunIcon } from "./site/ui";
import s from "./AppAcademic.module.scss";

const researchItems = research.flatMap((theme) => theme.items);

const PAGE_KEYWORDS: Record<PageId, string> = {
  about: "home ~ bio",
  news: "updates",
  publications: "pubs papers",
  projects: "research work",
  teaching: "courses",
  awards: "competitions certificates training",
  cv: "resume positions experience education skills teaching service references",
};

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    localStorage.getItem("site-theme") === "dark" ? "dark" : "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("site-theme", theme);
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "light" ? "dark" : "light")), []);
  return { theme, toggle };
}

function App() {
  const { theme, toggle: toggleTheme } = useTheme();
  const route = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const firstRender = useRef(true);

  // New page: update the title, start at the top, and move focus to the heading.
  useEffect(() => {
    const label = PAGES.find((p) => p.id === route.page)?.label ?? "About";
    document.title =
      route.page === "about"
        ? `${personalInfo.name} - Computational Biology & Bioinformatics`
        : `${label} | ${personalInfo.name}`;
    setMenuOpen(false);

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!route.item) window.scrollTo(0, 0);
    document.querySelector<HTMLElement>("[data-page-title]")?.focus({ preventScroll: true });
  }, [route.page, route.item]);

  const openConsole = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setConsoleOpen(true);
  }, []);

  const closeConsole = useCallback(() => {
    setConsoleOpen(false);
    returnFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const shortcut = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (shortcut || (e.key === "/" && !isTypingTarget(e.target))) {
        e.preventDefault();
        openConsole();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openConsole]);

  const commands = useMemo<Command[]>(() => {
    const open = (url: string) => () => {
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      ...PAGES.map((page) => ({
        name: page.id === "about" ? "cd ~" : `cd ${page.id}`,
        description: page.id === "about" ? "About (home)" : `Go to ${page.label}`,
        keywords: PAGE_KEYWORDS[page.id],
        run: () => navigate(page.id),
      })),
      ...researchItems.map((item) => ({
        name: `cat ${item.id}`,
        description: `${item.name}: ${item.subtitle}`,
        keywords: `${item.name} ${item.subtitle} project open read`,
        run: () => navigate("projects", item.id),
      })),
      { name: "open cv", description: "Open my CV (PDF)", keywords: "resume pdf", run: open(personalInfo.resumeUrl) },
      { name: "open github", description: "github.com/chandula00", keywords: "code repos", run: open(personalInfo.github) },
      { name: "open linkedin", description: "LinkedIn profile", keywords: "profile", run: open(personalInfo.linkedin) },
      {
        name: "mail",
        description: personalInfo.academicEmail,
        keywords: "email contact write",
        run: () => {
          window.location.href = `mailto:${personalInfo.academicEmail}`;
        },
      },
      {
        name: "more --all",
        description: "Expand every entry on this page",
        keywords: "expand open all",
        run: () => broadcastExpand(true),
      },
      {
        name: "less --all",
        description: "Collapse every entry on this page",
        keywords: "collapse close all",
        run: () => broadcastExpand(false),
      },
      { name: "theme", description: "Switch between light and dark", keywords: "dark light mode", run: toggleTheme },
      { name: "ls", description: "List the pages you can cd into", keywords: "pages dir", run: () => "cd " },
      { name: "help", description: "List every command", keywords: "commands ?", run: () => "" },
    ];
  }, [toggleTheme]);

  let page;
  switch (route.page) {
    case "news":
      page = <NewsPage />;
      break;
    case "publications":
      page = <PublicationsPage />;
      break;
    case "projects":
      page = <ProjectsPage item={route.item} />;
      break;
    case "teaching":
      page = <TeachingPage />;
      break;
    case "awards":
      page = <AwardsPage />;
      break;
    case "cv":
      page = <CvPage item={route.item} />;
      break;
    default:
      page = <AboutPage />;
  }

  return (
    <>
      <a
        href="#main"
        className={s.skip}
        onClick={(e) => {
          e.preventDefault();
          document.querySelector<HTMLElement>("[data-page-title]")?.focus();
        }}
      >
        Skip to content
      </a>

      <header className={s.header}>
        <div className={s.bar}>
          <a href={pageHref("about")} className={s.brand}>
            {personalInfo.name}
          </a>

          <button
            type="button"
            className={s.menuButton}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>

          <nav
            id="site-nav"
            aria-label="Pages"
            className={`${s.nav} ${menuOpen ? s.navOpen : ""}`}
          >
            <ul>
              {PAGES.map((p) => (
                <li key={p.id}>
                  <a
                    href={pageHref(p.id)}
                    className={route.page === p.id ? s.navActive : undefined}
                    aria-current={route.page === p.id ? "page" : undefined}
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className={s.searchPill}
            onClick={openConsole}
            aria-haspopup="dialog"
            aria-keyshortcuts="/ Control+K Meta+K"
            aria-label="Search or run a command"
          >
            <SearchIcon />
            <span className={s.searchPillText}>Search commands</span>
            <kbd className={s.searchPillKey}>/</kbd>
          </button>

          <button
            type="button"
            className={s.iconButton}
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            title={theme === "light" ? "Dark theme" : "Light theme"}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </header>

      <main id="main" className={s.page}>
        {page}
      </main>

      <footer className={s.footer}>
        <div className={s.footerTop}>
          <div className={s.footerInner}>{personalInfo.location}</div>
        </div>
        <div className={s.footerInner}>
          <p className={s.footerLinks}>
            <a href={`mailto:${personalInfo.academicEmail}`}>Email</a>
            <ExternalLink href={personalInfo.resumeUrl}>CV</ExternalLink>
            <ExternalLink href={personalInfo.github}>GitHub</ExternalLink>
            <ExternalLink href={personalInfo.linkedin}>LinkedIn</ExternalLink>
          </p>
          <p className={s.footerHint}>
            Press <kbd>/</kbd> to run a command, like <code>cd publications</code> or{" "}
            <code>cat absorb</code>
          </p>
          <p className={s.footerMeta}>
            © {new Date().getFullYear()} {personalInfo.name}. Last updated{" "}
            {personalInfo.lastUpdated}.
          </p>
        </div>
      </footer>

      {consoleOpen && <CommandLine commands={commands} onClose={closeConsole} />}
    </>
  );
}

export default App;
