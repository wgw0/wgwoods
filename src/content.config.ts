import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicSlugs } from './data/topics';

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
			// Topic slugs from src/data/topics.ts
			topics: z.array(z.enum(topicSlugs)).default([]),
			// A talk id from src/data/talks.ts, shown as a slide viewer at the end of the post
			talk: z.string().optional(),
			// Keeps the post in the big card on the home page, above newer posts, until the flag is removed
			featured: z.boolean().default(false),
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

export const collections = { blog, guides };
