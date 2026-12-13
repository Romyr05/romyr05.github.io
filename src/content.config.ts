import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { skillKeys } from "@data/skills";

// Each folder in src/content/projects/<id>/index.mdx is one project.
// The folder name becomes the id used in URLs (/projects/<id>) and PINNED_PROJECTS.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.union([z.string(), z.array(z.string()).min(1)]),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      skills: z.array(z.enum(skillKeys)).default([]),
      demoURL: z.url().optional(),
      repoURL: z.url().optional(),
      /** Relative to the MDX file, e.g. ./preview.png */
      image: image().optional(),
      relatedPosts: z.array(z.string()).optional(),
      draft: z.boolean().default(false),
    }),
});

// Blog posts. Achievement write-ups are posts too; src/data/achievements.ts links to them.
const posts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.union([z.string(), z.array(z.string()).min(1)]),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      image: image().optional(),
      draft: z.boolean().default(false),
    }),
});

// Experience. Each folder in src/content/work/<id>/index.mdx is one job (/work/<id>).
// Only the frontmatter fields without .optional()/.default() are required; the
// body is free-form (proof of work, photos, anything) and can be left empty.
const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      company: z.string(),
      companyURL: z.url().optional(),
      /** Relative to the MDX file, e.g. ./logo.png (briefcase icon if left out) */
      companyLogo: image().optional(),
      /** Which section of /work this job is listed under */
      category: z.enum(["Professional", "Volunteer"]),
      /** Shown as pills under the title. Add a new tag here first. */
      tags: z
        .array(
          z.enum([
            "Professional",
            "Entrepreneurship",
            "Startup",
            "Leadership",
            "Volunteer",
            "Internship",
            "Remote",
          ]),
        )
        .default([]),
      location: z.string().optional(),
      startDate: z.coerce.date(),
      /** Leave out if current */
      endDate: z.coerce.date().optional(),
      /** One line, shown on the home page row */
      description: z.union([z.string(), z.array(z.string()).min(1)]).optional(),
      /** Bullets shown on the detail page ("What I worked on") and the CV */
      highlights: z.array(z.string()).optional(),
      skills: z.array(z.enum(skillKeys)).default([]),
      /** Relative to the MDX file, e.g. ./photo.jpg */
      image: image().optional(),
      /** Certificate / recommendation link */
      proofURL: z.url().optional(),
      /** Blog post ids for the "in my own words" story */
      relatedPosts: z.array(z.string()).optional(),
      /** Project ids */
      relatedProjects: z.array(z.string()).optional(),
    }),
});

export const collections = { projects, posts, work };
