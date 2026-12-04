/**
 * Page routing for the portfolio: true game-style pages, not one long
 * scrolling document. Hash routing (#/about, #/projects, ...) so deep
 * links, refresh, and the browser back button all land on the right page.
 * Legacy plain anchors (#about) are mapped to the same pages.
 */

export type PageId =
  | "home"
  | "about"
  | "credentials"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "contact";

export const PAGE_IDS: PageId[] = [
  "home",
  "about",
  "credentials",
  "projects",
  "skills",
  "experience",
  "education",
  "contact",
];

export const PAGE_LABELS: Record<PageId, string> = {
  home: "Home",
  about: "About",
  credentials: "Credentials",
  projects: "Projects",
  skills: "Skills",
  experience: "Experience",
  education: "Education",
  contact: "Contact",
};

const LEGACY_HASH: Record<string, PageId> = {
  hero: "home",
  home: "home",
  about: "about",
  credentials: "credentials",
  projects: "projects",
  skills: "skills",
  experience: "experience",
  education: "education",
  contact: "contact",
};

export function parseHash(): PageId {
  if (typeof window === "undefined") {
    return "home";
  }
  const raw = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  if (!raw) {
    return "home";
  }
  return LEGACY_HASH[raw] ?? "home";
}

export function pageHash(page: PageId): string {
  return `#/${page}`;
}
