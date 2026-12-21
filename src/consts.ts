// Site-wide settings. Change these to update the name and description everywhere.

export const SITE_TITLE = 'William Woods';
export const SITE_DESCRIPTION =
	'Writing on people, culture and how organisations change, with a lens on defence and security.';
// Longer description for the home page's meta tag (search results want roughly 120 to 160 characters).
export const HOME_META_DESCRIPTION =
	'William Woods writes on people, culture and how organisations change, with a lens on defence and security. Essays, talks and projects.';
export const GITHUB_URL = 'https://github.com/wgw0';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/w-woods/';
export const SUBSTACK_URL = 'https://wgw0.substack.com';
// Permanent short link used by the QR code; its destination is set in public/_redirects.
export const SITE_URL_LINKEDIN_SHORT = 'https://wgwoods.co.uk/linkedin';
// Google Tag Manager container. Tracking is off while this is empty, and never runs in `astro dev`.
export const GTM_ID = 'GTM-K7MM3TR9';
// First-party path for GTM and GA4, served by Cloudflare's Google tag gateway (see ANALYTICS.md).
// Must match the measurement path set in Cloudflare. Empty to load from googletagmanager.com.
export const GTM_PATH = '/k9q4';
