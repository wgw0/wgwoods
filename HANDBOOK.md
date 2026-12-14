# Handbook

How wgwoods.co.uk is built, written, styled, published and measured, from a new idea to a post that's live on the site and on Substack.

This file is the overview. Two topics have their own detailed docs:

- [DESIGN.md](DESIGN.md): how the site looks and why (colours, type, layout, what to avoid).
- [ANALYTICS.md](ANALYTICS.md): Google Tag Manager, GA4, events and internal traffic.

## Contents

1. [How the site fits together](#how-the-site-fits-together)
2. [Working on it locally](#working-on-it-locally)
3. [Where things live](#where-things-live)
4. [Content types](#content-types)
5. [Writing a post](#writing-a-post)
6. [Images](#images)
7. [Publishing now, or scheduling for later](#publishing-now-or-scheduling-for-later)
8. [Cross-posting to Substack](#cross-posting-to-substack)
9. [Styling and design](#styling-and-design)
10. [Analytics](#analytics)
11. [Short links, QR codes and other bits](#short-links-qr-codes-and-other-bits)
12. [Working with Claude Code](#working-with-claude-code)
13. [Troubleshooting](#troubleshooting)

## How the site fits together

```
Markdown in this repo ──push to main──▶ GitHub ──▶ Cloudflare Pages builds with Astro ──▶ wgwoods.co.uk
        ▲                                 │
        │                                 └── GitHub Action releases queued drafts (hourly from 07:17 UTC)
   you, or Claude Code
```

- **Astro** turns the Markdown posts and `.astro` pages into a static site. There's no server or database. Everything is built ahead of time into plain HTML, CSS and images.
- **GitHub** (`wgw0/wgwoods`, public) holds the source. `main` is the live branch.
- **Cloudflare Pages** watches `main`. Every push triggers a build (`npm run build`, output in `dist/`), and the result goes live within a minute or two. Cloudflare also serves the short links in `public/_redirects` and the first-party analytics path.
- **A GitHub Action** releases scheduled posts from `drafts/` on their dates (see [scheduling](#publishing-now-or-scheduling-for-later)).
- **Substack** (`wgw0.substack.com`) gets a copy of each post, pasted in by hand or by Claude Code, and the site post links back to it.

## Working on it locally

Astro needs Node.js 22.23.4 or newer (`package.json` says so under `engines`). If the Node on your machine is older, run Astro through a temporary Node 22 instead of upgrading:

```sh
npx -y -p node@22 node node_modules/astro/bin/astro.mjs dev
npx -y -p node@22 node node_modules/astro/bin/astro.mjs build
```

Install dependencies with the same Node 22, or npm quietly skips the native packages (`sharp` for images) and builds fail later:

```sh
npx -y -p node@22 npm install
```

With a current Node, the usual commands work:

```sh
npm install
npm run dev       # preview at http://localhost:4321, reloads as you edit
npm run build     # build the whole site into dist/
npm run preview   # serve the built dist/ to check it before pushing
```

Run a build before pushing anything substantial. It type-checks every post's frontmatter, so a typo in a date or an unknown topic fails here instead of on Cloudflare.

Tracking (GTM and GA4) never loads in `npm run dev`, so testing locally doesn't pollute the analytics.

## Where things live

| To change... | Edit this |
|---|---|
| Site name, description, social links, GTM ID | `src/consts.ts` |
| Blog posts (one file per post) | `src/content/blog/` |
| Posts queued for a future date | `drafts/` |
| Images used in posts | `src/assets/blog/<post-slug>/` |
| Guides (standalone how-to pages) | `src/content/guides/` |
| Topics that posts can be tagged with | `src/data/topics.ts` |
| Talks (slides and script shown under a post) | `src/data/talks.ts`, images in `src/assets/talks/<id>/` |
| Projects / apps list | `src/data/projects.ts` |
| Work history on the About page | `src/data/experience.ts` |
| Home page | `src/pages/index.astro` |
| About page | `src/pages/about.astro` |
| Writing page and topic pages | `src/pages/blog/index.astro`, `src/pages/blog/topics/[topic].astro` |
| Scope page (what the site covers, audience, sourcing) at `/scope/` | `src/pages/scope.astro` |
| Extra search terms for the Writing page (organisations, programmes, ideas) | `src/data/keywords.ts` |
| Breadcrumb trails | `src/components/Breadcrumbs.astro`, trails for fixed pages in `src/layouts/Base.astro` |
| RSS feed at `/rss.xml` | `src/pages/rss.xml.ts` |
| How a single post is laid out | `src/layouts/BlogPost.astro` |
| Header, footer, author box, post list | `src/components/` |
| Colours, fonts, spacing, all CSS | `src/styles/global.css` |
| Link preview (Open Graph) images | `src/lib/og.ts`, served by `src/pages/og/[...slug].png.ts` |
| Short links | `public/_redirects` |
| Files served as-is (favicons, robots.txt, small apps) | `public/` |
| Which pages go in the sitemap | `astro.config.mjs` |
| Scheduled release job | `.github/workflows/release-scheduled-posts.yml` |

## Content types

### Blog posts

The main writing, listed on the home page and at `/blog/`. Each post is one Markdown file in `src/content/blog/`. The filename becomes the address: `my-post.md` is published at `wgwoods.co.uk/blog/my-post/`.

Frontmatter (checked by `src/content.config.ts`):

```yaml
---
title: 'Why do honest people sign off numbers they don''t believe?'
description: 'One-line subtitle, shown under the title and in link previews'
pubDate: '2026-11-27'
originalUrl: 'https://wgw0.substack.com/p/...'   # optional: the Substack copy
topics: [procurement, innovation]                # required: 1-3 slugs from src/data/topics.ts
updatedDate: '2026-12-01'                        # optional: shown when a post is revised
keywords: [Typhoon, Ukraine]                     # optional: extra search terms for the Writing page
talk: accu-2024                                  # optional: a talk id from src/data/talks.ts
---
```

YAML single-quoted strings escape an apostrophe by doubling it (`don''t`).

### Topics

Defined in `src/data/topics.ts`: `procurement` (Procurement & industry), `innovation` (Innovation & adoption), `leadership` (Leadership & culture), `people` (People & skills), `incentives` (Rules & incentives), `theory` (Organisational theory) and `strategy` (Strategy & security). Each gets its own page at `/blog/topics/<slug>/`. Every post needs one to three of them, picked for what the post is mainly about rather than everything it mentions. The build enforces this for published posts and for queued posts in `drafts/` alike: a post with no topics, more than three, a repeat or a slug that isn't in `topics.ts` fails the build, and the error lists the valid slugs. Drafts are checked by a `drafts` collection in `src/content.config.ts` that reads only their frontmatter and is never shown on the site, so a bad tag is caught when the draft is pushed, not on its release day. The "Check posts" GitHub Action builds every push to `main` and emails you if it fails. Topics are meant to be shared across posts, so only add a new one once at least three posts would use it; add the entry in `topics.ts`, and a post using a slug that isn't listed fails the build. The old broad topics, `change` and `defence`, redirect to `/blog/` in `public/_redirects`.

### The Writing page, search and breadcrumbs

`/blog/` is a hub rather than a plain list. A numbered topic index sits under a search box, folded away by default, and picking a topic or typing filters the full list in place. Without JavaScript the topics are ordinary links to their own pages, and the whole list is always in the page for search engines. A filtered view can be shared as `/blog/#procurement`.

**What search matches.** Each post's title, description, topic names and keywords. Keywords are found automatically: `src/data/keywords.ts` lists organisations, programmes and ideas with their other spellings (for example `['Ministry of Defence', 'MOD', 'MoD']`), and a post matches an entry if its body uses any of the names. Every name then becomes searchable, so "ministry of defence" finds a post that only says "MOD". A new post that mentions an organisation not on the list won't match it until you add a line there, or give that post its own `keywords: [...]` in the frontmatter. Search also forgives typos: when nothing on the page starts with a word you typed, it falls back to close spellings (one slip for words of four to seven letters, two for longer ones), and the status line says "close to" instead of "matching".

**Breadcrumbs.** Every page except the home page, 404 and utility pages has a trail ("Home / Writing / Post title") above the heading, and the same trail is published to search engines as `BreadcrumbList` data. Posts, topic pages and guides pass their own trail to `Base.astro` with a `crumbs` prop. The fixed pages (Writing, About, Guides, What I write about) are listed in `fixedTrails` in `Base.astro`. A step can also change with the page the reader came from: `/scope/` sits under Writing, but shows About when you arrive from the About page and drops the middle step when you arrive from the home page. Add a `fromPage` entry to a step to do the same elsewhere.

### Guides

Standalone, search-friendly pages at `/guides/<slug>/`, kept out of the post list. They live in `src/content/guides/` and take `shortTitle` (for lists and cards), an optional shorter `seoTitle`, and an optional `faq` list that's shown at the end and marked up for search engines. Current examples: the Hacking for MoD student guide and Trapping Langton's ant.

### Talks

A post can show a slide viewer at the end with the slides, the script and any references, plus a video link. Add the talk to `src/data/talks.ts`, export the slides at 1920px wide into `src/assets/talks/<id>/slide-01.png`, `slide-02.png` and so on, and put `talk: <id>` in the post's frontmatter. The organisational culture post uses this for the ACCU 2024 talk.

### Projects

Listed in `src/data/projects.ts`. Copy an entry and fill it in. The `/projects/` page still builds but is unlinked and kept out of the sitemap for now.

## Writing a post

1. **Pick the topic.** Posts look at the human and organisational side of defence and change: what it actually takes for organisations to change and deliver, using a news story as the starting point for an organisational question. The `defence-ideas` skill can scout UK Defence Journal and pitch ideas (see [Working with Claude Code](#working-with-claude-code)).
2. **Write it** in `src/content/blog/<slug>.md`, or in `drafts/<slug>.md` if it's going out on a later date. Use a short, readable slug; it's permanent once published.
3. **House style**, in brief (the full rules are in the `blog-writing` skill):
   - First person, curious and plain. British spelling.
   - Short `##` section headings in sentence case. The post title is the page's only H1, so `##` keeps the heading levels in order (H1 then H2) for search engines and screen readers. Use `###` only for a sub-section inside a `##` section. Posts before December 2026 use `###`, which still works.
   - Link every fact, figure, quote and study inline, on the words that make the claim, preferably to the primary source (the NAO report, the committee transcript, the paper's DOI). No reference list at the end.
   - Give the strongest counterargument a fair hearing.
   - Vary the endings. Check how the last three posts end and use a different shape: the argument's final step, an image or callback to the opening, an open question, what to watch next, or (only occasionally) a practical test for the reader. No "A test" or "Conclusion" headings, no summary, no hopeful look at the future.
   - No em dashes, straight quotes, bold used rarely.
4. **Add images** (next section).
5. **Build** to check it, then publish or schedule it.

Links to other posts on the site can be relative (`/blog/the-valley-of-death-revisited/`). When the post is copied to Substack, these need to become full `https://wgwoods.co.uk/...` links, which the cross-post process handles.

## Images

Every post should have two to four photos, spread through the text where each one illustrates the paragraph next to it.

**Only use images you're allowed to use**, and confirm the licence on the source page:

- Public domain, including US government photos (DVIDS, defense.gov, af.mil and similar).
- Crown copyright under the Open Government Licence (many UK MOD and GOV.UK images).
- CC0, CC BY or CC BY-SA, for example from Wikimedia Commons.

Never use non-commercial or no-derivatives Creative Commons images, news agency or Getty photos, company press images without an open licence, screenshots of other sites, or AI-generated images.

**Choosing them:** go for specific, real photos of the ship, place, unit or event being discussed, ideally with something happening in them (people at work, kit in use, a shipyard mid-build). Avoid generic stock-style shots and photos of politicians. Look at each one before using it.

**Where they go:** save files in `src/assets/blog/<post-slug>/` with descriptive names (`hms-glasgow-type-26-govan.jpg`), at around 1600px wide and ideally under 600 KB. Astro converts them to WebP and sizes them at build time.

**How to write them:** an image line, a blank line, then an italic caption that says what it shows and credits the photographer and licence:

```markdown
![Plain description of the photo, for alt text](../../assets/blog/my-post/my-photo.jpg)

*HMS Glasgow at BAE Systems' Govan yard, November 2022. Photo by Ian Dick ([CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)), via Wikimedia Commons.*
```

The path is always `../../assets/blog/...`, written as if the post is in `src/content/blog/`, even while it's waiting in `drafts/`.

Credit lines by licence:

- US government: "US Navy photo by X (public domain)".
- UK OGL: "MOD photo by X (Crown copyright, Open Government Licence v3.0)".
- Creative Commons: "Photo by X (CC BY-SA 4.0), via Wikimedia Commons", with the licence name linked to its deed.

Narrow (portrait) images are centred automatically. Link preview images are generated for every post from its title, so there's nothing to make by hand.

## Publishing now, or scheduling for later

### Publish now

Put the post in `src/content/blog/`, build, commit and push to `main`. Cloudflare deploys it within a couple of minutes. To check it's live, open `https://wgwoods.co.uk/blog/<slug>/`.

### Schedule for a later date

1. Save the post as `drafts/<slug>.md` with the future `pubDate`.
2. Put its images in `src/assets/blog/<slug>/` as normal.
3. Commit and push.

Every hour from 07:17 to 22:17 UTC, the **Release scheduled posts** GitHub Action (`.github/workflows/release-scheduled-posts.yml`) checks each file in `drafts/`. Any draft whose `pubDate` is today or earlier is moved into `src/content/blog/`, committed by `github-actions[bot]` and pushed, which triggers the normal Cloudflare deploy. It runs on GitHub's servers, so your computer doesn't need to be on. GitHub often runs scheduled jobs late or skips one when busy, which is why it tries hourly: a post goes out at the first run that works on its date, usually in the morning.

- **To edit a queued post:** change the file in `drafts/` and push before its date.
- **To cancel or delay one:** delete the file, or move its `pubDate` later.
- **To release one early:** set its `pubDate` to today and push, then in the GitHub repo open Actions, choose "Release scheduled posts" and click "Run workflow" (or just move the file into `src/content/blog/` yourself).
- **Pull first:** after a release, the bot has pushed a commit, so run `git pull` before working on the site again.

The repo is public, so queued drafts can be read on GitHub before their date. They don't appear on the site until they're released.

## Cross-posting to Substack

Each site post also goes to `wgw0.substack.com`, with the same text, headings, links, images and captions. The `substack-crosspost` skill does this through Chrome, where you're signed in to Substack. The steps are:

1. The post must be live on the site first, because Substack copies each image from the live URL when the post is pasted in.
2. A script builds the post into HTML that points at the live images, and turns relative site links into full `https://wgwoods.co.uk/...` links.
3. In a new Substack draft, the title and subtitle (the post's `description`) are typed in, and the body is pasted as HTML. Substack turns it into native paragraphs, headings, links and captioned images, and copies the images to its own CDN so they work in email.
4. The draft is checked against the site post (image, caption, heading and link counts).
5. You choose: publish and email subscribers, publish on the web only, or leave it as a draft.
6. The Substack URL is added to the site post's frontmatter as `originalUrl`, committed and pushed. The post page then links to the Substack copy.

Substack doesn't update when the site post changes. If you edit a post after cross-posting, the Substack copy needs the same change made by hand.

Scheduled releases only publish to the site. Substack is still a separate step for each post, done once it's live.

## Styling and design

All the visual rules are in [DESIGN.md](DESIGN.md). In short:

- White page, navy type, gold accent. Dark mode is the default; visitors can switch to light with the footer toggle (the choice is remembered in their browser).
- Playfair Display for headings, Inter for body text and navigation, JetBrains Mono for dates and metadata. The fonts are self-hosted through `@fontsource` packages, so nothing loads from Google.
- Gold marks things and never fills them. Gold text uses the darker bronze `--accent` to pass contrast checks.
- One featured element per page. Motion is kept to a fade-in on load and the reading progress bar, and respects reduced-motion settings.

All CSS is in `src/styles/global.css`, built on colour and spacing tokens (CSS custom properties) defined at the top, with dark-mode values alongside. Change a token there and it changes everywhere. Read DESIGN.md before restyling anything, and add to it when you make a design decision worth keeping.

## Analytics

Tracking is Google Tag Manager (`GTM-K7MM3TR9`) feeding GA4, served first-party through Cloudflare's Google tag gateway on the path set in `GTM_PATH` in `src/consts.ts`. It only loads in production builds. The site pushes page context and events (such as post reads and outbound link clicks) to the dataLayer from `src/scripts/analytics.ts`, and your own visits are tagged as internal traffic.

The full specification, the GTM container setup (exported to `analytics/gtm-container.json`) and the GA4 admin settings are in [ANALYTICS.md](ANALYTICS.md). Update that file when you add or change an event.

## Short links, QR codes and other bits

- **Short links** are in `public/_redirects`, served by Cloudflare: `/linkedin` and `/li` go to LinkedIn. They use 302 (temporary) redirects on purpose, so a destination can change later without breaking printed QR codes.
- **QR code:** `/qr/` and `/qr-linkedin.svg` generate a QR code for the `/linkedin` short link. The `/qr/` page is kept out of the sitemap.
- **Small apps** can live as plain files under `public/`, for example `public/bjass/` (the blackjack assistant), which loads the same GTM container.
- **RSS feed:** `/rss.xml` lists every post, newest first, with its topics as categories, and is advertised in the head of every page. It is built from the blog collection, so new posts appear on release with no extra step. Guides are left out.
- **Sitemap and search:** `@astrojs/sitemap` builds the sitemap, filtered in `astro.config.mjs` to leave out `/projects`, `/qr/` and the 404 page. `public/robots.txt` points search engines at it.
- **Site-wide settings** such as the name, description, and GitHub, LinkedIn and Substack URLs are in `src/consts.ts`.

## Working with Claude Code

Most of the writing and publishing can be done by asking Claude Code. Three skills cover it:

| Skill | What it does |
|---|---|
| `/defence-ideas` | Reads recent UK Defence Journal coverage, filters out party-political stories, and pitches about five article ideas through your lens, each with a thesis, outline, sources and counterargument. You pick one (or several) and it writes them. |
| `/blog-writing` | Your editorial lens, voice, prose rules and research workflow, plus the image and source rules above. Used for writing, planning or reviewing any post. |
| `/substack-crosspost` | Copies a live site post to Substack and links it back, as described above. It always asks before publishing. |

`AGENTS.md` in this repo gives Claude Code the project basics (dev server commands, the Node 22 workaround, where projects and analytics are documented).

A typical run: `/defence-ideas`, pick the ideas you like, say when each should go out, and the posts are written with images, queued in `drafts/` and released on their dates. Then `/substack-crosspost` each one once it's live.

## Troubleshooting

- **Build fails on frontmatter:** the error names the file (a `drafts →` entry means a queued post). Check the date format (`'YYYY-MM-DD'`), that `topics` lists one to three slugs from `src/data/topics.ts`, that `originalUrl` is a full URL, and that apostrophes in single-quoted strings are doubled.
- **Build fails with an image error:** the path in the post doesn't match a real file. Paths are `../../assets/blog/<slug>/<file>` and are case-sensitive on Cloudflare.
- **`sharp` or other native module errors:** dependencies were installed with an older Node. Reinstall with `npx -y -p node@22 npm install`.
- **A scheduled post didn't appear:** in GitHub, open Actions and check the "Release scheduled posts" run for that morning. If it moved the file but the site didn't update, check the Cloudflare Pages deployments list. You can re-run the workflow by hand.
- **Push rejected:** the release bot has pushed since your last pull. Run `git pull --rebase` and push again.
- **Images missing on Substack:** the site post wasn't live (or had just been rebuilt with new image filenames) when it was pasted in. Wait for the deploy and paste again into a fresh draft.
