export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category?: string;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  /** Cover drawing id from src/site/covers.tsx. */
  cover?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string[];
  technologies?: string[];
  logo?: string;
  url?: string;
  /** Groups entries on the CV-style experience list. */
  kind?: 'research' | 'teaching' | 'industry' | 'service';
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  description?: string;
  logo?: string;
  badges?: string[];
  url?: string;
  urlLabel?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  description?: string;
  url?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  description: string[];
  url?: string;
  codeUrl?: string;
  webUrl?: string;
  status?: string;
  award?: string;
  /** Short venue label shown in the publication badge, e.g. "ICLR". */
  abbr?: string;
}

export interface ResearchArea {
  name: string;
  note: string;
  /** Research item id the card links to, e.g. "absorb". */
  project?: string;
}

export interface ResearchLink {
  label: string;
  url: string;
}

export interface ResearchItem {
  /** Short handle used by the command line, e.g. `cat absorb`. */
  id: string;
  name: string;
  subtitle: string;
  summary: string;
  result?: string;
  status: string;
  award?: string;
  details?: string[];
  links?: ResearchLink[];
}

export interface ResearchTheme {
  id: string;
  title: string;
  items: ResearchItem[];
}

export interface CvCourse {
  code: string;
  name: string;
  /** When it ran, e.g. "Nov. 2025". */
  when?: string;
}

/** One row on the CV page: date badge and place on the left, details on the right. */
export interface CvEntry {
  id: string;
  /** Short range for the badge, e.g. "2025 – present". */
  date: string;
  location?: string;
  title: string;
  url?: string;
  org?: string;
  orgUrl?: string;
  /** Smaller italic lines: sub-roles, exact dates, collaborators. */
  notes?: string[];
  /** Bullet points; **bold** marks key phrases. */
  points?: string[];
  courseGroups?: { label: string; courses: CvCourse[] }[];
  links?: ResearchLink[];
  tools?: string[];
}

export interface CvReference {
  name: string;
  url?: string;
  credentials: string;
  roles: string[];
  email: string;
}

export interface NewsItem {
  id: string;
  date: string;
  category: string;
  title: string;
  description?: string;
  url?: string;
  urlLabel?: string;
  /** Extra links shown after the main one, e.g. a LinkedIn post. */
  links?: ResearchLink[];
  highlight?: boolean;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  url?: string;
}

export type Theme = 'light' | 'dark';

export interface CommandOutput {
  command: string;
  output: React.ReactNode;
  timestamp: Date;
}
