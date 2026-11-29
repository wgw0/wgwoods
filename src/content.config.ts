import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicSlugs } from './data/topics';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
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
		}),
});

export const collections = { blog };
