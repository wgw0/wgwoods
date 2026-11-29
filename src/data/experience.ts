// Work history shown on the About page, newest first.
// Add a job by copying an employer block; add a promotion by adding a role at the top of `roles`.
//   start / end: 'Mon YYYY'; leave `end` out for a current role
//   org:         optional line under the role title (e.g. the client)
//   link:        optional { text, url } shown after the summary, e.g. a related guide
//   summary:     optional short paragraphs about the role, written as prose rather than CV bullets

export type Role = {
	title: string;
	org?: string;
	start: string;
	end?: string;
	summary?: string[];
	link?: { text: string; url: string };
};

export type Employer = {
	name: string;
	url?: string;
	location?: string;
	roles: Role[];
};

export const experience: Employer[] = [
	{
		name: 'Hookflash',
		url: 'https://www.hookflash.co.uk',
		location: 'London · Hybrid',
		roles: [
			{
				title: 'Senior Analyst',
				start: 'Jun 2026',
				summary: [
					'I work on analytics and advisory projects for clients in retail, healthcare, sport and the non-profit sector. Much of it is setting up measurement on Google and Adobe platforms, both on websites and on servers, so clients can trust what their data tells them about customer behaviour and how their platforms perform.',
					'The rest is helping commercial and operational teams use that data. I build the reporting, forecasting and planning models behind budgets, resourcing and scenario planning, including for advertising budgets worth millions of pounds. I usually work embedded with the client, translating between their business teams and our technical delivery team and keeping projects on course as requirements change.',
				],
			},
			{
				title: 'Technical Analyst',
				start: 'Jan 2025',
				end: 'Jun 2026',
			},
		],
	},
	{
		name: 'BSc (Hons) Software Engineering [First Class]',
		location: 'University of Portsmouth',
		roles: [
			{
				title: 'Consulting Engagement – Ministry of Defence (Hacking for MoD)',
				org: 'Defence Intelligence Training Group',
				start: 'Sep 2023',
				end: 'Dec 2023',
				summary: [
					'I led a team of six advising the Defence School of Intelligence on a specific organisational problem. We ran discovery interviews and workshops with MoD personnel, civil servants and contractors to check we had understood the problem properly before trying to solve it.',
					'Our final report set out a solution and how to put it in place, including the risks, the dependencies and what it would take for people to actually adopt it.',
				],
				link: { text: 'Read my guide to Hacking for MoD', url: '/guides/hacking-for-mod/' },
			},
			{
				title: 'Business Systems Analysis Project – Ophthalmic Manufacturing Company',
				start: 'Jan 2023',
				end: 'Jun 2023',
				summary: [
					'I worked with a director at an ophthalmic manufacturer to review how the company operated. Using qualitative research, process mapping, SWOT and workflow analysis, I looked for where work got stuck and how well day-to-day operations matched what the company was trying to achieve.',
					'Delays in procurement approvals were one example, slowing turnaround times. I presented the findings and recommended fixes to the leadership team in a final report.',
				],
			},
		],
	},
];
