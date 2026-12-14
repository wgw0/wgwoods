import { getImage } from 'astro:assets';
import portrait from '../assets/portrait.jpg';
import { GITHUB_URL, LINKEDIN_URL, SITE_TITLE, SUBSTACK_URL } from '../consts';

// Structured data (schema.org JSON-LD) describing William, for search engines.
// The About page carries the full Person; other pages refer to it by @id.

export const SITE_ORIGIN = 'https://wgwoods.co.uk';
export const PERSON_ID = `${SITE_ORIGIN}/about/#person`;
export const ACCU_TALK_URL = 'https://www.youtube.com/watch?v=eJv0touFMgg';

export async function personSchema() {
	const image = await getImage({ src: portrait, width: 640, format: 'jpeg' });
	return {
		'@type': 'Person',
		'@id': PERSON_ID,
		name: SITE_TITLE,
		url: `${SITE_ORIGIN}/about/`,
		image: new URL(image.src, SITE_ORIGIN).href,
		jobTitle: 'Senior Analyst',
		description:
			'Senior Analyst writing on people, culture and organisational change, with a focus on defence and security.',
		disambiguatingDescription:
			'Senior Analyst who writes about procurement, people, leadership and organisational change in UK defence organisations. Author of wgwoods.co.uk.',
		alumniOf: {
			'@type': 'CollegeOrUniversity',
			name: 'University of Portsmouth',
		},
		hasCredential: {
			'@type': 'EducationalOccupationalCredential',
			credentialCategory: 'degree',
			name: 'BSc (Hons) Software Engineering, First Class',
		},
		knowsAbout: [
			'Organisational change',
			'Business transformation',
			'Organisational culture',
			'Sociotechnical systems',
			'Change management',
			'Defence procurement',
			'Defence industry',
		],
		sameAs: [LINKEDIN_URL, GITHUB_URL, SUBSTACK_URL],
	};
}

export const websiteSchema = {
	'@type': 'WebSite',
	'@id': `${SITE_ORIGIN}/#website`,
	url: `${SITE_ORIGIN}/`,
	name: SITE_TITLE,
	inLanguage: 'en-GB',
	publisher: { '@id': PERSON_ID },
};
