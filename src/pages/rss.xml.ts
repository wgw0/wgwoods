// RSS feed of the writing, at /rss.xml. Written by hand (no extra package): one item per post,
// newest first, with the topics as categories. Guides are left out, as they aren't dated articles.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { topics } from '../data/topics';
import { SITE_ORIGIN } from '../lib/person';

const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
	const posts = (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

	const items = posts
		.map((post) => {
			const link = `${SITE_ORIGIN}/blog/${post.id}/`;
			return `    <item>
      <title>${escape(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
      <description>${escape(post.data.description)}</description>
${post.data.topics.map((t) => `      <category>${escape(topics[t].name)}</category>`).join('\n')}
    </item>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(SITE_TITLE)}</title>
    <link>${SITE_ORIGIN}/</link>
    <description>${escape(SITE_DESCRIPTION)}</description>
    <language>en-gb</language>
    <lastBuildDate>${(posts[0]?.data.updatedDate ?? posts[0]?.data.pubDate ?? new Date()).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

	return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
