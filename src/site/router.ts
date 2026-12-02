import { useEffect, useState } from "react";

// Hash routes (#/publications) keep every page working on GitHub Pages
// without server-side rewrites.

export type PageId =
  | "about"
  | "news"
  | "publications"
  | "projects"
  | "teaching"
  | "awards"
  | "cv";

export const PAGES: { id: PageId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "news", label: "News" },
  { id: "publications", label: "Publications" },
  { id: "projects", label: "Projects" },
  { id: "teaching", label: "Teaching" },
  { id: "awards", label: "Awards" },
  { id: "cv", label: "CV" },
];

const PAGE_IDS = new Set<string>(PAGES.map((p) => p.id));

export interface Route {
  page: PageId;
  /** Optional item on the page, e.g. "absorb" in #/projects/absorb. */
  item?: string;
}

function parse(hash: string): Route {
  const [first, second] = hash.replace(/^#\/?/, "").split("/");
  const page = PAGE_IDS.has(first) ? (first as PageId) : "about";
  return { page, item: second || undefined };
}

export function pageHref(page: PageId, item?: string): string {
  const base = page === "about" ? "#/" : `#/${page}`;
  return item ? `${base}/${item}` : base;
}

export function navigate(page: PageId, item?: string) {
  const target = pageHref(page, item);
  if (window.location.hash === target) {
    // Same route: re-dispatch so the page can react (e.g. re-open an item).
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = target;
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

/** Broadcast from the command line: `more --all` / `less --all`. */
export const EXPAND_EVENT = "site:expand-all";

export function useExpandAll(onExpand: (open: boolean) => void) {
  useEffect(() => {
    const handler = (e: Event) => onExpand((e as CustomEvent<boolean>).detail);
    window.addEventListener(EXPAND_EVENT, handler);
    return () => window.removeEventListener(EXPAND_EVENT, handler);
  }, [onExpand]);
}

export function broadcastExpand(open: boolean) {
  window.dispatchEvent(new CustomEvent(EXPAND_EVENT, { detail: open }));
}
