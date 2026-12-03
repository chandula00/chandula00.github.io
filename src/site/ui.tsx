import type { ReactNode } from "react";
import { dash } from "./format";
import s from "../AppAcademic.module.scss";

export const ExternalLink = ({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

/** The "+ more" / "− less" toggle used for expandable entries. */
export function MoreToggle({
  open,
  controls,
  label,
  onToggle,
}: {
  open: boolean;
  controls: string;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={s.more}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={`${open ? "Show less" : "Show more"} about ${label}`}
      onClick={onToggle}
    >
      {open ? "less" : "more"}
      <ChevronIcon />
    </button>
  );
}

export function PageHeader({ title, intro }: { title: string; intro?: ReactNode }) {
  return (
    <header className={s.pageHeader}>
      <h1 className={s.pageTitle} tabIndex={-1} data-page-title>
        {title}
      </h1>
      {intro && <p className={s.pageIntro}>{intro}</p>}
    </header>
  );
}

export function SectionTitle({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className={s.sectionTitle}>
      {children}
    </h2>
  );
}

/** Date column + body, as on the reference site's awards and news rows. */
export function Entry({
  date,
  title,
  meta,
  children,
}: {
  date?: string;
  title: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <li className={s.entry}>
      <p className={s.entryDate}>{date ? dash(date) : ""}</p>
      <div className={s.entryBody}>
        <h3 className={s.entryTitle}>{title}</h3>
        {meta && <p className={s.entryMeta}>{meta}</p>}
        {children}
      </div>
    </li>
  );
}

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </svg>
);

export const CvIcon = () => (
  <svg {...iconProps}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h6" />
  </svg>
);

export const GitHubIcon = () => (
  <svg {...iconProps}>
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  </svg>
);

export const LinkedInIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
  </svg>
);

export const PinIcon = () => (
  <svg {...iconProps} width={13} height={13}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
);

/** Small up-right arrow marking a link that opens another site. */
export const ExternalArrowIcon = () => (
  <svg {...iconProps} width={12} height={12} strokeWidth={2.2}>
    <path d="M8 16 16 8M9 8h7v7" />
  </svg>
);

export const UniversityIcon = () => (
  <svg {...iconProps}>
    <path d="M3 9.5 12 4l9 5.5M4.5 20h15M3.5 20h17" />
    <path d="M6 10.5V17M10 10.5V17M14 10.5V17M18 10.5V17M5 17h14" />
  </svg>
);

export const SearchIcon = () => (
  <svg {...iconProps} width={18} height={18}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.4-4.4" />
  </svg>
);

export const ChevronIcon = () => (
  <svg {...iconProps} width={16} height={16} strokeWidth={2}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const SunIcon = () => (
  <svg {...iconProps} width={18} height={18}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const MoonIcon = () => (
  <svg {...iconProps} width={18} height={18}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </svg>
);
