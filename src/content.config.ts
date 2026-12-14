import { readdir, readFile } from 'node:fs/promises';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse as parseYaml } from 'yaml';
import { topicSlugs } from './data/topics';

// Every post needs one to three topics from src/data/topics.ts, with no repeats.
// Shared by published posts and queued drafts, so a draft with missing or unknown
// topics fails the build as soon as it is pushed, not on the day it is released.
const topicList = topicSlugs.join(', ');
const topicsField = z
	.array(z.enum(topicSlugs, { error: `Unknown topic. Use one of: ${topicList} (see src/data/topics.ts)` }), {
		error: `Add topics: [...] with one to three of: ${topicList} (see src/data/topics.ts)`,
	})
	.min(1, `Give the post at least one topic: ${topicList}`)
	.max(3, 'Give the post at most three topics')
	.refine((t) => new Set(t).size === t.length, 'A topic is listed twice');

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Link to the original post, for posts brought over from Substack
			originalUrl: z.string().url().optional(),
			// 1-3 topic slugs from src/data/topics.ts (required)
			topics: topicsField,
			// Extra search terms for the Writing page, on top of those found in src/data/keywords.ts
			keywords: z.array(z.string()).optional(),
			// A talk id from src/data/talks.ts, shown as a slide viewer at the end of the post
			talk: z.string().optional(),
			// Keeps the post in the big card on the home page, above newer posts, until the flag is removed
			featured: z.boolean().default(false),
		}),
});

// Queued posts in drafts/, which the release workflow moves into the blog on their pubDate.
// Never rendered: this collection only exists so every build checks their frontmatter early.
// It reads frontmatter only, because body image paths are written relative to src/content/blog.
const drafts = defineCollection({
	loader: async () => {
		const dir = new URL('../drafts/', import.meta.url);
		const files = (await readdir(dir).catch(() => [] as string[])).filter((f) => f.endsWith('.md'));
		return Promise.all(
			files.map(async (f) => {
				const src = await readFile(new URL(f, dir), 'utf-8');
				const fm = src.match(/^﻿?---\r?\n([\s\S]*?)\r?\n---/);
				if (!fm) throw new Error(`drafts/${f} has no frontmatter`);
				return { ...parseYaml(fm[1]), id: f.replace(/\.md$/, '') };
			}),
		);
	},
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		originalUrl: z.string().url().optional(),
		topics: topicsField,
		keywords: z.array(z.string()).optional(),
		talk: z.string().optional(),
		featured: z.boolean().optional(),
	}),
});

// Standalone guides at /guides/<id>/: practical, search-friendly pages kept out of the post list.
const guides = defineCollection({
	loader: glob({ base: './src/content/guides', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		shortTitle: z.string(), // used in lists and link cards
		seoTitle: z.string().optional(), // shorter <title> for search results (aim for about 60 characters)
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		// Shown as an FAQ section at the end and marked up for search engines
		faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
	}),
});

export const collections = { blog, guides, drafts };
