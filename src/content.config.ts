import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const baseSchema = z.object({
  title: z.string(),
  description: z.string(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  published: z.boolean().default(true),
  featured: z.boolean().default(false),
  date: z.coerce.date(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().optional(),
  logo: z.string().optional(),
});

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: baseSchema.extend({
    author: z.string().default('Shiraz Qamar'),
    readingTime: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: baseSchema.extend({
    url: z.url().optional(),
    role: z.string(),
    status: z.string().default('Public reference'),
    services: z.array(z.string()).default([]),
  }),
});

export const collections = { posts, projects };
