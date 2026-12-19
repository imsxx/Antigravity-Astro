import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const toggle = z.union([z.boolean(), z.object({ enabled: z.boolean() })]);

const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/posts' }),
  schema: z
    .object({
      title: z.string(),
      summary: z.string().optional(),
      description: z.string().optional(),
      date: z.coerce.date().optional(),
      pubDate: z.coerce.date().optional(),
      updated: z.coerce.date().optional(),
      updatedDate: z.coerce.date().optional(),
      category: z.string().optional(),
      tags: z.array(z.string()).default([]),
      series: z.string().optional(),
      series_order: z.number().optional(),
      seriesOrder: z.number().optional(),
      cover: z.string().optional(),
      draft: z.boolean().default(false),
      pinned: z.boolean().default(false),
      toc: toggle.optional(),
      comments: z
        .union([
          z.boolean(),
          z.object({
            enabled: z.boolean(),
            provider: z.string().optional(),
          }),
        ])
        .optional(),
      katex: toggle.optional(),
      lightbox: toggle.optional(),
    })
    .refine((data) => Boolean(data.date || data.pubDate), {
      message: 'Either date or pubDate is required',
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().optional(),
    date: z.coerce.date().optional(),
    links: z
      .array(
        z.object({
          name: z.string(),
          url: z.string(),
          description: z.string().optional(),
          icon: z.string().optional(),
        }),
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, pages };
