import type { ImageMetadata } from 'astro';

// Talks with slides and a script, shown as a slide viewer at the end of a post.
// A post opts in with `talk: <id>` in its frontmatter.
// Slide images live in src/assets/talks/<id>/slide-NN.png (exported from the deck at 1920px wide).

export type Slide = {
	title: string; // short label, used for alt text and the slide list
	script?: string[]; // what was said on this slide, one string per paragraph
	references?: { text: string; url: string }[];
};

export type Talk = {
	title: string;
	event: string;
	date: string; // display date
	videoUrl?: string;
	slides: Slide[];
};

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/talks/*/slide-*.png', { eager: true });

export function slideImages(id: string): ImageMetadata[] {
	return Object.entries(images)
		.filter(([path]) => path.includes(`/talks/${id}/`))
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([, mod]) => mod.default);
}

export const talks: Record<string, Talk> = {
	'accu-2024': {
		title: 'Work-Work Balance: Organisational Culture Matters',
		event: 'ACCU 2024',
		date: 'April 2024',
		videoUrl: 'https://www.youtube.com/watch?v=eJv0touFMgg',
		slides: [
			{ title: 'Work-Work Balance: Organisational culture matters' },
			{
				title: 'Introduction',
				script: [
					'Hello, my name’s William and I am a final year student at the University of Portsmouth studying Software Engineering.',
					'Through my studies I’ve found that I’m less interested in technology, and more so in the human element, more specifically the how and why behind people’s work.',
					'So I thought I would talk here today about one of the biggest “whys” that affects people’s work, organisational culture.',
				],
			},
			{
				title: 'Content',
				script: [
					'These are the 6 points that I would like to address in this presentation, I will outline what organisational culture is, its importance to you, the impact of both positive and negative cultures, an overview of a model to assess organisational culture and our role in maintaining a positive culture.',
				],
			},
			{
				title: 'What is organisational culture?',
				script: [
					'So what is organisational culture?',
					'Organisational culture as a term has been around for about a century in academic writing, it unsurprisingly refers to the culture found inside of an organisation.',
					'Organisational culture is almost like the personality of an organisation, it’s made up of shared values, beliefs and assumptions about how people should behave and interact, how decisions should be made and how work activities should be carried out. (CMI, 2015)',
					'So to put it simply, I would say that it is the shared beliefs and values that people have that dictates how they behave.',
					'It’s this influence on behaviour that makes organisational culture so impactful on your working life.',
				],
			},
			{
				title: 'Why is it important to understand?',
				script: [
					'Culture is one of the building blocks of an organisation and has a huge impact on the way they operate.',
					'“Culture eats strategy for breakfast” is a famous quote from management consultant and writer Peter Drucker. It conveys that, whilst strategy is important, if it doesn’t resonate with the existing culture of the organisation then it will struggle to succeed.',
					'Knowing the details of an organisation’s culture is like having a map to navigate the workplace. It gives valuable insights into the underlying dynamics, unwritten rules, and behaviours that shape how things work.',
					'Trying to navigate an organisation without understanding its culture can lead to confusion and mistakes.',
				],
			},
			{
				title: 'Why is it important to understand? (continued)',
				script: [
					'Therefore, understanding organisational culture helps you align your actions, decisions, and behaviours with everyone’s mission and values helping you communicate better, resolve conflicts positively, and succeed in their work.',
					'Furthermore, organisational culture greatly affects job satisfaction, engagement, and overall well-being at work. People who fit well with the culture are more likely to enjoy their work, feel fulfilled, and contribute to success. (Mirji, et al, 2023)',
					'Regardless of role, you play an important part in shaping and maintaining the organisational culture. By understanding the culture, they can help create a positive work environment, as I will discuss later.',
				],
			},
			{
				title: 'The impact of a positive organisational culture',
				script: [
					'So let’s talk about what kinds of organisational cultures are out there, what they are like and how they affect us. We’ll start by talking about positive org cultures.',
					'What does it mean to have a positive culture?',
					'At its core, a positive culture prioritises the well-being of employees, offers support at all levels, and has policies in place that encourage respect, trust, empathy, and support.',
				],
			},
			{
				title: 'Qualities of a positive culture',
				script: [
					'Some of the key qualities of a positive culture are flexibility, creative freedom, shared values between yourself and others, trust and a focus on growth and improvement.',
				],
			},
			{
				title: 'Effects of a positive culture',
				script: [
					'These qualities of a positive culture mean that you experience a work life that is much more enjoyable and rewarding. Firstly, the flexibility and creative freedom that is provided allows for you to be more productive, working in the way they would like gives them the autonomy to approach the work in a way that best suits them.',
					'Having shared values between the employees and the organisation means that they are aligned on goals. This alignment means that employees are more motivated to work productively on projects that are meaningful to both the organisation and you.',
					'A sense of trust is important to this positive culture as it means that you can work on projects without fear of failure. This means that they are exploring and innovating more effectively, resulting in more enjoyable work that assists in their professional development.',
					'Finally, a focus on growth and improvement in the culture means that you are always able to learn and better yourself, professionally and personally. This ability to learn freely means that they become more effective at their work, and more understanding of its context and environment, improving their ability to perform their role and increasing their satisfaction and understanding.',
				],
			},
			{
				title: 'The impact of a negative organisational culture',
				script: [
					'What does it mean to have a negative culture?',
					'A negative culture does not prioritise employee well-being through actions and policies and contains dysfunctional behaviour, infighting, poor communication, power struggles, and low morale.',
				],
			},
			{
				title: 'Qualities of a negative culture',
				script: [
					'Some of the qualities of a negative culture are constant high-pressure environments, weak leadership, an unhealthy work-life balance and communication issues.',
				],
			},
			{
				title: 'Effects of a negative culture',
				script: [
					'This kind of culture in an organisation can have a significant impact on you.',
					'By having constant high pressure on employees to produce results with limited time, they are at a high risk of burnout, this is the state of being exhausted due to prolonged stress and leaves you feeling demotivated and reduces their ability to perform.',
					'Weak leadership in an organisation means that there is a lack of direction and guidance from management to employees, this leaves you feeling unsupported and unable to succeed in their roles. When people feel like they aren’t able to achieve, they become demotivated and unhappy with their work.',
					'A poor work-life balance similarly contributes to burnout and dissatisfaction in employees, reducing their motivation, productivity and enjoyment of their work.',
					'It’s important to remember that people experience and understand culture differently based on their beliefs and how they see the organisation. This means that, although culture has an impact on everybody, it can have a different impact on you based on your experiences.',
				],
			},
			{
				title: 'Strong and weak cultures',
				script: [
					'It’s important to note that we are talking about positive and negative cultures, not strong and weak cultures.',
					'We can see some of the differences, in practice, between having a strong or weak culture in play in an organisation.',
					'Remember, having a strong culture doesn’t always lead to an advantage and can, in some cases, be toxic to the organisation and you.',
				],
			},
			{
				title: 'How can we assess organisational culture?',
				script: [
					'So how can we assess the culture of an organisation, and understand why it has formed?',
					'There have been many cultural models developed to assess organisational culture, but I want to focus on one specifically.',
					'The cultural web model, developed by Johnson and Scholes in 1992 depicts six different elements that combine to form the “paradigm”, what we know as the culture.',
					'By applying these elements to a culture, we can find the stories that shape the organisation’s identity, identify the rituals and routines that reinforce cultural norms, decode the symbolism that communicates its values, and analyse both the formal structure and informal power dynamics that impact decision-making and behaviour.',
					'This model gives us an effective way to assess culture in an organisation, because it gives us applicable elements that can be questioned or discovered inside of an organisation, to build up a picture and understanding of what its culture may be like.',
				],
			},
			{
				title: 'What’s our role in maintaining a positive organisational culture?',
				script: [
					'It’s crucial to realise the power we have in shaping an organisation’s culture. No matter where we stand in a company, we can influence it. Understanding this helps us ensure we’re creating a great workplace for ourselves and others.',
					'However, different roles in an organisation will have different capabilities to sway the culture.',
				],
			},
			{
				title: 'Our role: leadership',
				script: [
					'Firstly, leadership defines the tone of a culture by setting values, communicating the missions and vision of the organisation, demonstrating fairness in their actions, fostering collaboration amongst employees by providing an environment where they feel able to contribute ideas freely, and providing recognition and reward to employees for their contributions.',
				],
			},
			{
				title: 'Our role: management',
				script: [
					'Similarly, managers and supervisors should be providing guidance and resources to employees to help them develop, encourage open communication between employees, horizontally and vertically, empower employees to work with autonomy and take ownership of their work, allowing them to take initiative, promote a healthy work-life balance by respecting employees’ time and workloads, and resolve conflicts fairly and quickly with constructive resolutions.',
				],
			},
			{
				title: 'Our role: employees',
				script: [
					'Employees can improve and sustain a positive culture by supporting their colleagues, contributing positively to goals and projects, providing constructive feedback to managers and leaders to help improve processes, communication, and overall effectiveness, and being enthusiastic about their work and having a willingness to learn and grow.',
				],
			},
			{
				title: 'Conclusion',
				script: [
					'Everyone plays a part in the shaping and reinforcing of an organisation’s culture. Consistent effort and commitment from all levels across an organisation are essential for a successful, and positive work environment.',
					'That concludes this presentation.',
				],
			},
			{
				title: 'References',
				references: [
					{
						text: 'Chartered Management Institute. (2015). Understanding Organisational Culture.',
						url: 'https://www.managers.org.uk/~/media/Files/PDF/Checklists/CHK-232-Understanding-organisational-culture.pdf',
					},
					{
						text: 'Mirji, H., Bhavsar, D. & Kapoor, R. (2023). Impact of Organizational Culture on Employee Engagement and Effectiveness. American Journal of Economics and Business Management, 6, 1–9.',
						url: 'https://www.researchgate.net/publication/367309332_Impact_of_Organizational_Culture_on_Employee_Engagement_and_Effectiveness',
					},
					{
						text: 'Forbes Technology Council. (2018). 13 Reasons Google Deserves Its “Best Company Culture” Award. Forbes.',
						url: 'https://www.forbes.com/sites/forbestechcouncil/2018/02/08/13-reasons-google-deserves-its-best-company-culture-award/',
					},
					{
						text: 'Newton, C. & Schiffer, Z. (2022, October 28). How weak leadership cratered Twitter’s morale. The Verge.',
						url: 'https://www.theverge.com/2022/10/28/23428103/twitter-morale-weak-leadership-elon-musk-parag-agrawal',
					},
					{
						text: 'Johnson, G. (2015). Cultural Web. Wiley Encyclopedia of Management, 12, 1–2.',
						url: 'https://doi.org/10.1002/9781118785317.weom120228',
					},
					{
						text: 'Cameron, K., Mora, C., Leutscher, T. & Calarco, M. (2011). Effects of Positive Practices on Organizational Effectiveness. The Journal of Applied Behavioral Science, 47(3), 266–308.',
						url: 'https://doi.org/10.1177/0021886310395514',
					},
				],
			},
		],
	},
};
