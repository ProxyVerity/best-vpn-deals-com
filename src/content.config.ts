import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    name: z.string().min(1),
    domain: z.string().min(3),
    url: z.string().url(),
    category: z.enum(['vpn', 'proxy', 'payments', 'privacy-tools', 'hosting', 'other']),
    categoryLabel: z.string().min(1),
    tagline: z.string().min(10).max(160),
    summary: z.string().min(40).max(320),
    pricing: z.string().min(1),
    bestFor: z.string().min(1),
    highlights: z.array(z.string().min(3)).min(2).max(6),
    specs: z.record(z.string(), z.string()),
    kind: z.enum(['exchange', 'listing']),
    backlink: z.string().url().optional(),
    screenshot: z.string().optional(),
    featured: z.boolean().default(false),
    updated: z.coerce.date(),
    order: z.number().int().default(100),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string().min(10),
    description: z.string().min(40).max(200),
    category: z.string().min(1),
    readTime: z.string().min(1),
    image: z.string().optional(),
    hideHeroImage: z.boolean().default(false),
    updated: z.coerce.date(),
    order: z.number().int().default(100),
  }),
});

export const collections = { reviews, guides };
