import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/case-studies" }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    industry: z.string(),
    service: z.string(),
    serviceTier: z.string(),
    spec: z.boolean().default(false),
    duration: z.string(),
    order: z.number().default(0),
    summary: z.string(),
    cover: z.string().optional(),
    accent: z.enum(["terracotta", "sage", "gold"]).default("terracotta"),
    problem: z.string(),
    approach: z.string(),
    process: z
      .array(
        z.object({
          step: z.string(),
          description: z.string(),
        }),
      )
      .min(1),
    outcomes: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      )
      .min(1),
    deliverables: z.array(z.string()).min(1),
    testimonial: z
      .object({
        quote: z.string(),
        author: z.string(),
        role: z.string(),
      })
      .optional(),
  }),
});

export const collections = { caseStudies };
