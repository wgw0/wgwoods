// Topics that posts can be tagged with in their frontmatter (`topics: [change, defence]`).
// Each topic gets a page at /blog/topics/<slug>/.

export const topics = {
	change: {
		name: 'Change & Transformation',
		description:
			'How organisations change: culture, systems, and what makes transformation stick for the people inside them.',
	},
	defence: {
		name: 'Defence',
		description: 'UK and allied defence: procurement, industry, and the organisations that turn plans into capability.',
	},
} as const;

export type TopicSlug = keyof typeof topics;
export const topicSlugs = Object.keys(topics) as [TopicSlug, ...TopicSlug[]];
