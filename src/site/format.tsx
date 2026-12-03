// Text and scrolling helpers shared by the pages.

export const dash = (range: string) => range.replace(/\s-\s/g, " – ");

/** Renders **bold** and [label](url) inside data strings. */
export const renderEmphasis = (text: string) =>
  text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const bold = /^\*\*(.+)\*\*$/.exec(part);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link)
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
          {link[1]}
        </a>
      );
    return part;
  });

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
