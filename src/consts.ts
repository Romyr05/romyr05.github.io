import type { Metadata, NavLink, Site, Social } from "@types";
import type { SkillKey } from "@data/skills";

// Every "TODO:" in this repo is a placeholder for you to replace.
// List them all with: grep -rn "TODO:" src public

export const SITE: Site = {
  TITLE: "Romyr Lopez",
  DESCRIPTION: "Romyr Lopez Personal Portfolio.",
  AUTHOR: "Romyr Lopez",
  ROLE: "Computer Science Student · Developer",
  TAGLINE:
    "AI/ML engineer and a fullstack developer who is interested in solving real world problems",
  EMAIL: "romyrlopez123@gmail.com",
  GITHUB_USERNAME: "romyr05",
  AVATAR: "/images/pfp_pic.jpg",
  SOURCE_URL: "https://github.com/romyr05/romyr05.github.io",
  NUM_PROJECTS_ON_HOMEPAGE: 4,
  NUM_WORK_ON_HOMEPAGE: 3,
  NUM_POSTS_ON_HOMEPAGE: 3,
};

/** false: every project/blog/work write-up shows src/pages/404.astro instead. */
export const WRITEUPS_READY: boolean = false;

/** false: hides the blog link in the header and the blog section on the home page. */
export const SHOW_BLOG: boolean = false;

export const SOCIALS: Social[] = [
  {
    NAME: "GitHub",
    HREF: "https://github.com/romyr05",
    ICON: "simple-icons:github",
  },
  {
    NAME: "LinkedIn",
    HREF: "https://www.linkedin.com/in/romyr-lopez/",
    ICON: "simple-icons:linkedin",
  },
  { NAME: "Email", HREF: `mailto:${SITE.EMAIL}`, ICON: "lucide:mail" },
  {
    NAME: "Iloilo, Philippines",
    HREF: "https://maps.google.com/?q=Iloilo,+Philippines",
    ICON: "lucide:map-pin",
  },
];

/** Top header links (the mockup's page links). */
export const NAV_LINKS: NavLink[] = [
  { LABEL: "projects", HREF: "/projects" },
  ...(SHOW_BLOG ? [{ LABEL: "blog", HREF: "/blog" }] : []),
  { LABEL: "achievements", HREF: "/achievements" },
  { LABEL: "cv", HREF: "/cv.pdf" }, // put the file at public/cv.pdf
];

// Pinned ids decide what shows on the home page, in this order.
// Ids must match a file/entry id in src/content or src/data.
export const PINNED_PROJECTS = [
  "manobela",
  "project-hermes",
  "astra",
  "pagbutlak",
];
export const PINNED_WORK = ["flyrank", "wsl", "sentimo"];
export const PINNED_ACHIEVEMENTS = ["psc11", "hackiloilo2026"];
/** Skills shown in the home page marquee (keys from src/data/skills.ts). */
export const PINNED_SKILLS = [
  "typescript",
  "react",
  "nextjs",
  "nodejs",
  "python",
  "fastapi",
  "postgresql",
  "supabase",
  "tailwind",
  "aws",
  "docker",
  "n8n",
] satisfies SkillKey[];

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: SITE.DESCRIPTION,
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Everything I've built and helped built.",
};

export const WORK: Metadata = {
  TITLE: "Experience",
  DESCRIPTION: "Where I've worked and volunteered.",
};

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION:
    "Notes on what I'm building and learning and everyday realizations.",
};

export const ACHIEVEMENTS: Metadata = {
  TITLE: "Achievements",
  DESCRIPTION: "Competitions and awards, each with the story behind it.",
};

export const SKILLS: Metadata = {
  TITLE: "Skills",
  DESCRIPTION:
    "My technical skills, with the tools and technologies I use to build things.",
};

export const CV: Metadata = {
  TITLE: "CV",
  DESCRIPTION: "Pdf",
};
