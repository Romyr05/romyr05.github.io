# Architecture

How this portfolio is put together: what each folder does and how they connect.

**The core idea:** this is a **static site** built with Astro. `astro build` reads
the content, runs the code under `src/`, and writes plain HTML/CSS to `dist/`.
Visitors download those finished files; no server runs code per visit. That's why
most logic runs **at build time**, and why mistakes like a missing image fail the
build instead of breaking the live site.

## The big picture

```mermaid
flowchart TD
    subgraph CONTENT["① Content: what you write"]
        MDX["src/content/<br/>projects/ · posts/ · work/<br/>(one folder per entry: index.mdx + images)"]
        DATA["src/data/<br/>achievements.ts · education.ts · skills.ts"]
        CONSTS["src/consts.ts<br/>site info, nav links, PINNED_* lists"]
        PUBLIC["public/<br/>files copied as-is<br/>(cv.pdf, images, robots.txt)"]
    end

    subgraph RULES["② Rules & helpers"]
        CONFIG["src/content.config.ts<br/>schemas: required fields & types"]
        LIB["src/lib/<br/>content.ts: getProjects, getPosts, getWork…<br/>utils.ts: formatDate, sortByDateDesc, pickPinned…"]
        TYPES["src/types.ts<br/>shared TypeScript types"]
    end

    subgraph UI["③ Presentation"]
        PAGES["src/pages/<br/>each file = one URL<br/>index · projects · blog · work · achievements · skills"]
        LAYOUT["src/layouts/Layout.astro<br/>shared page shell"]
        COMP["src/components/<br/>reusable pieces: cards, rows, header…"]
        STYLES["src/styles/global.css<br/>Tailwind + theme colours"]
    end

    subgraph BUILD["④ Build & ship"]
        ASTRO["astro.config.mjs<br/>integrations: mdx, sitemap, icons, pagefind"]
        DIST["dist/<br/>finished static HTML site"]
        GH[".github/workflows/<br/>ci.yaml: lint, test, build<br/>deploy.yaml: GitHub Pages"]
    end

    DATA -- "skill keys" --> CONFIG
    CONFIG -- "validates" --> MDX
    MDX -- "getCollection()" --> LIB
    DATA --> LIB
    TYPES --> CONSTS

    LIB -- "sorted, filtered entries" --> PAGES
    DATA -- "achievements, education, skills" --> PAGES
    CONSTS -- "titles, PINNED_*" --> PAGES

    PAGES -- "wrapped in" --> LAYOUT
    LAYOUT -- "Head, Header, Footer" --> COMP
    PAGES -- "uses" --> COMP
    LIB -- "formatDate etc." --> COMP
    CONSTS -- "NAV_LINKS" --> COMP
    STYLES --> LAYOUT

    PAGES -- "astro build" --> DIST
    PUBLIC -- "copied" --> DIST
    ASTRO --> DIST
    DIST --> GH
```

## ① Content: the files you edit most

| Folder / file                              | What it holds                                                                                                                            | How it connects                                                                        |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `src/content/projects/`, `posts/`, `work/` | One **folder per entry**: `index.mdx` (frontmatter at the top, free text below) plus that entry's images. **The folder name is the id.** | Validated by `content.config.ts`, loaded through `src/lib/content.ts`                  |
| `src/data/`                                | Plain TypeScript arrays for things without a full page: `achievements.ts`, `education.ts`, `skills.ts`                                   | Imported directly by pages; `skills.ts` also supplies the valid skill names to schemas |
| `src/consts.ts`                            | Site-wide settings: name, nav links (incl. `/cv.pdf`), page titles, and the `PINNED_*` lists that choose what the homepage shows         | Read by pages and by `Header`                                                          |
| `public/`                                  | Files copied to the site **unchanged**: `public/cv.pdf` becomes `/cv.pdf`                                                                | Bypasses the build pipeline entirely                                                   |

**Two kinds of image:** images in `src/content/...` are _processed_ (resized,
converted to `.webp`); images in `public/` are served exactly as they are. That's
why fields declared with `image()` in the schema (e.g. `companyLogo`) must point at
a file next to the `.mdx`, like `./logo.png`.

**Renaming a folder changes its id.** Update any `PINNED_*` list in `src/consts.ts`
and any `relatedPost` / `relatedProject` that pointed at the old id; otherwise the
entry silently disappears from where it was pinned.

## ② Rules & helpers

- **`src/content.config.ts`**: defines a **schema** per collection (which
  frontmatter fields exist, which are required, their types). A misspelled skill or
  a missing `company` fails the build with a clear error instead of rendering a
  broken page.
- **`src/lib/content.ts`**: the one place content is loaded. `getProjects()` and
  `getPosts()` hide `draft: true` entries in production and sort newest-first. It
  also links things together, e.g. `getAchievementForPost()` finds the achievement
  that points at a blog post.
- **`src/lib/utils.ts`**: small pure functions (`formatDate`, `formatDateRange`,
  `sortByDateDesc`, `pickPinned`, `readingTime`), covered by `utils.test.ts`
  (Vitest).
- **`src/types.ts`**: TypeScript shapes for `consts.ts` (Site, NavLink, Social…).

## ③ Presentation

- **`src/pages/`**: **file-based routing**; the file path is the URL.
  - `pages/achievements/index.astro` → `/achievements`
  - `pages/projects/[...id].astro` → `/projects/budgetly`, `/projects/weather-cli`, …
    The `[...id]` part is a **dynamic route**: `getStaticPaths()` generates one page
    per entry.
  - `rss.xml.ts` → `/rss.xml` (a feed, not a page)
- **`src/layouts/Layout.astro`**: the shell every page sits in. It includes
  `<Head>` (title, SEO meta), `<Header>` (nav pill) and `<Footer>`, so they're
  written once.
- **`src/components/`**: reusable building blocks. Pages pass data in as **props**;
  components render it. Roughly:
  - **Page structure:** `Container`, `Section`, `PageHeader`, `BackLink`, `MoreLink`
  - **Per content type:** `ProjectCard`, `PostItem`, `WorkRow`, `AchievementCard`,
    `AchievementRow`, `EducationCard`, `CertCard`
  - **Interactive:** `ThemeToggle`, `Search` (Pagefind), `VisitorCounter`,
    `GithubContributions`
- **`src/styles/global.css`**: Tailwind setup and theme colours (`--color-bg`,
  `--color-accent`…). The light/dark toggle works by switching these variables.
- **`src/icons/`**: custom SVG icons for astro-icon (currently empty; built-in sets
  are Lucide and Simple Icons).

## ④ Build & ship

- **`astro.config.mjs`**: enables the integrations: **MDX** (components inside
  markdown), **sitemap**, **astro-icon**, and **Pagefind** (search index built after
  the site).
- **`dist/`**: generated output. Never edit it; it's rebuilt every time.
- **`.github/workflows/`**: `ci.yaml` runs format check → lint → tests → build on
  GitHub; `deploy.yaml` publishes to GitHub Pages.
- **Quality tooling:** `.husky/` + `.lintstagedrc.json` run Prettier and ESLint on
  staged files before each commit; `commitlint` enforces messages like `feat: …`.

## Example: the homepage's Experience section, end to end

```mermaid
sequenceDiagram
    participant W as src/content/work/wsl/index.mdx
    participant S as content.config.ts
    participant L as lib/content.ts
    participant C as consts.ts (PINNED_WORK)
    participant P as pages/index.astro
    participant R as components/WorkRow.astro
    participant D as dist/index.html

    W->>S: frontmatter checked against schema
    S->>L: valid entry (id = "wsl")
    L->>P: getWork() → all jobs, newest first
    C->>P: ["wsl", "sentimo"]
    P->>P: pickPinned() keeps only pinned ids
    P->>R: <WorkRow item={job} />
    R->>D: HTML with optimised logo (.webp)
```

Every section follows the same pattern: **content → validated → loaded and sorted
by `lib/` → chosen by the page (often via `consts.ts`) → rendered by a component →
written to `dist/`.** When something doesn't show up, walk those steps in order.
