// Search keywords for the Writing hub. The hub's search box matches a post's title,
// description, topics and anything listed here that the post mentions, so people can find
// an article by an organisation, programme or idea even when it isn't in the title.
//
// Each entry is one thing, with the other ways it gets written. A post matches an entry if
// its body uses any of the names or aliases, and then every name and alias becomes
// searchable ("Ministry of Defence" finds a post that only ever says "MOD"). Acronyms
// match whole words with exact capitals; longer names ignore capitals.
//
// To add one, add a line below. A post can also list its own extras in its frontmatter:
// `keywords: [Typhoon, Ukraine]`.

import type { CollectionEntry } from 'astro:content';

const entries: string[][] = [
	// Government and parliament
	['Ministry of Defence', 'MOD', 'MoD'],
	['National Audit Office', 'NAO'],
	['Public Accounts Committee', 'PAC'],
	['Defence Committee'],
	['Defence Investment Plan'],
	['National Armaments Director'],
	['NATO'],
	['NHS'],
	// Services
	['Royal Air Force', 'RAF'],
	['Royal Navy'],
	['British Army', 'Army'],
	['US Army'],
	['US Air Force'],
	// Industry
	['BAE Systems', 'BAE'],
	['MBDA'],
	['KBR'],
	['KPMG'],
	['SMEs', 'SME', 'small and medium-sized enterprises'],
	['Edgewing Forge'],
	// Innovation bodies and programmes
	['Defence and Security Accelerator', 'DASA'],
	['Defence Innovation Unit', 'DIU'],
	['DIANA'],
	['GCAP'],
	['Hacking for Defence'],
	// Ideas and people
	['Tavistock Institute'],
	['sociotechnical systems', 'sociotechnical', 'STS'],
	['upper echelons theory', 'upper echelons'],
	['absorptive capacity', 'Cohen and Levinthal'],
	['Theory of Constraints', 'Goldratt'],
	['lean thinking'],
	['valley of death'],
	['Hambrick'],
	['recruitment', 'recruiting'],
	['Ukraine'],
];

// Two or more capitals in a short name means an acronym (MOD, MoD, SMEs): match its exact capitals.
const isAcronym = (term: string) => term.length <= 6 && (term.match(/[A-Z]/g) ?? []).length >= 2;
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const matchers = entries.map((names) => ({
	names,
	tests: names.map((name) => new RegExp(`\\b${escape(name)}\\b`, isAcronym(name) ? '' : 'i')),
}));

/** Everything a post can be found by beyond its title and description. */
export function keywordsFor(post: CollectionEntry<'blog'>): string[] {
	const body = post.body ?? '';
	const found = new Set<string>(post.data.keywords ?? []);
	for (const { names, tests } of matchers) {
		if (tests.some((t) => t.test(body))) for (const n of names) found.add(n);
	}
	return [...found];
}
