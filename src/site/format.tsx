// Text and scrolling helpers shared by the pages.

export const dash = (range: string) => range.replace(/\s-\s/g, " – ");

export const renderEmphasis = (text: string) =>
  text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));

export const highlightSelf = (authors: string) =>
  authors
    .split(/(Chandula Adhikari[*†]*)/g)
    .map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));

export function paperLinkLabel(url: string): string {
  if (url.includes("openreview.net")) return "OpenReview";
  if (url.includes("drive.google.com")) return "Manuscript";
  return "Paper";
}

export const withPeriod = (text: string) => (/[.!?)]$/.test(text) ? text : `${text}.`);

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}
