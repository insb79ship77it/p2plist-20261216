// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const infoCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    pubDate: z.string(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = {
  info: infoCollection,
};
