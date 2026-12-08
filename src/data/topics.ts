// Topics that posts can be tagged with in their frontmatter (`topics: [procurement, innovation]`).
// Each topic gets a page at /blog/topics/<slug>/. Give a post one to three topics, and only add a
// new topic once at least three posts would share it.
// The old broad topics (change, defence) redirect to /blog/ in public/_redirects.

export const topics = {
	procurement: {
		name: 'Procurement & industry',
		description:
			'How defence buys things: contracts, suppliers, costings and the industrial base that turns money into kit.',
	},
	innovation: {
		name: 'Innovation & adoption',
		description:
			'Why new ideas and technology struggle to get from a trial or a first contract into everyday use.',
	},
	leadership: {
		name: 'Leadership & culture',
		description: 'How leaders and organisational culture shape what people notice, decide and do.',
	},
	people: {
		name: 'People & skills',
		description: 'Recruiting, training and keeping the people who do the work, and the knowledge they carry.',
	},
	incentives: {
		name: 'Rules & incentives',
		description: 'How targets, approvals and rules change behaviour, often in ways nobody intended.',
	},
	theory: {
		name: 'Organisational theory',
		description: 'Explainers on the ideas behind organisational change: sociotechnical systems, culture and leadership.',
	},
	strategy: {
		name: 'Strategy & security',
		description: 'Deterrence, alliances and security, looked at through the organisations behind them.',
	},
} as const;

export type TopicSlug = keyof typeof topics;
export const topicSlugs = Object.keys(topics) as [TopicSlug, ...TopicSlug[]];
