// Problem finder for guides: turns a <div data-triage> into a yes/no walk-through that ends on a
// type of problem, with a link down to that type's paragraph in the guide. Does nothing if the page
// has no [data-triage] box. The box's own text is the fallback when JavaScript is off.

type Result = { type: string; who: string };
type Question = { q: string; yes: string | Result; no: string | Result };

const NONE: Result = { type: '', who: '' };

const r = (type: string, who: string): Result => ({ type, who });

const nodes: Record<string, Question> = {
	people: {
		q: 'Is the problem mainly about people: who joins, who stays, what they can do or how they are doing?',
		yes: 'recruit',
		no: 'info',
	},
	recruit: {
		q: 'Are people leaving, or is it hard to recruit the people you need?',
		yes: r('Recruitment and retention', 'Police forces, fire and rescue services, the NHS, retail and hospitality.'),
		no: 'skills',
	},
	skills: {
		q: 'Are people missing skills, or is their training out of date?',
		yes: r('Skills and training', 'The NHS, nursing and paramedic lecturers at your university, and professional bodies that run CPD schemes.'),
		no: 'wellbeing',
	},
	wellbeing: {
		q: 'Are people stressed, struggling or unwell?',
		yes: r('Wellbeing and mental health', 'Student support and staff wellbeing services, mental health and service charities, and occupational health teams.'),
		no: 'org',
	},
	org: {
		q: 'Is it down to how the organisation is set up: its structure, its culture or who is responsible for what?',
		yes: r('Personnel or organisational', 'Whoever deals with the same issue at your university, which almost certainly has it too.'),
		no: 'info',
	},
	info: {
		q: 'Is it mainly about information: where it is kept, or who gets to see it?',
		yes: 'lost',
		no: 'work',
	},
	lost: {
		q: 'Is information being lost, duplicated or kept in the wrong place?',
		yes: r('Data and knowledge management', 'Records managers, archivists, librarians and data protection officers.'),
		no: 'reach',
	},
	reach: {
		q: 'Is the information failing to reach the people who need it?',
		yes: r('Information sharing', 'Local councils, internal communications teams, and the people the information is meant for.'),
		no: 'work',
	},
	work: {
		q: 'Is it about how work gets done: the steps, systems or approvals involved?',
		yes: 'buy',
		no: 'things',
	},
	buy: {
		q: 'Is it about buying things or paying for them?',
		yes: r('Procurement and finance', 'Councils, NHS trusts and your university\'s procurement team.'),
		no: 'digital',
	},
	digital: {
		q: 'Is a clunky system or a manual process slowing people down?',
		yes: r('Digital or process', 'Organisations that have had the same problem, and companies that sell a fix (with care).'),
		no: 'ops',
	},
	ops: {
		q: 'Is effort being duplicated across teams, or is the whole operation slower than it should be?',
		yes: r('Operations', 'Manufacturing, logistics and large service companies, and process improvement methods such as lean.'),
		no: 'things',
	},
	things: {
		q: 'Is it about physical things or places: equipment, stock, buildings or the land around them?',
		yes: 'logistics',
		no: NONE,
	},
	logistics: {
		q: 'Is it about getting things to the right place at the right time?',
		yes: r('Logistics and supply', 'Supermarkets, couriers and logistics firms.'),
		no: 'estates',
	},
	estates: {
		q: 'Is it about buildings, accommodation or maintenance?',
		yes: r('Estates and infrastructure', 'Housing associations, university estates teams and NHS estates departments.'),
		no: 'safety',
	},
	safety: {
		q: 'Are people at risk of getting hurt?',
		yes: r('Health and safety', 'Businesses closest to your case: if it is workshop safety, businesses that run workshops.'),
		no: 'env',
	},
	env: {
		q: 'Is it about harm to the environment?',
		yes: r('Environmental', 'Environmental charities near your sponsor\'s base and your university\'s sustainability team.'),
		no: NONE,
	},
};

const slug = (s: string) => 'problem-' + s.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-+$/, '');

/** Give each "<strong>X problems.</strong>" paragraph in the guide an id the result can link to. */
function tagTargets(root: HTMLElement) {
	const types = new Set(Object.values(nodes).flatMap((n) => [n.yes, n.no]).filter((x): x is Result => typeof x !== 'string' && x.type !== '').map((x) => x.type));
	root.querySelectorAll('p > strong:first-child').forEach((strong) => {
		const text = strong.textContent ?? '';
		for (const type of types) {
			if (text.startsWith(type)) {
				const p = strong.parentElement!;
				p.id = slug(type);
				p.classList.add('triage-target');
			}
		}
	});
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text?: string) {
	const e = document.createElement(tag);
	if (cls) e.className = cls;
	if (text !== undefined) e.textContent = text;
	return e;
}

function mount(box: HTMLElement) {
	const intro = Array.from(box.children) as HTMLElement[];
	const history: string[] = [];
	box.setAttribute('aria-live', 'polite');

	const button = (label: string, onClick: () => void, cls = 'triage-btn') => {
		const b = el('button', cls, label);
		b.type = 'button';
		b.addEventListener('click', onClick);
		return b;
	};

	const render = (parts: HTMLElement[], actions: HTMLElement[]) => {
		box.replaceChildren(...parts);
		const row = el('div', 'triage-actions');
		row.append(...actions);
		box.append(row);
	};

	const focusFirst = () => box.querySelector<HTMLButtonElement>('.triage-btn')?.focus({ preventScroll: true });

	const showIntro = () => {
		history.length = 0;
		render(intro.map((c) => c.cloneNode(true) as HTMLElement), [button('Start', () => go('people'))]);
	};

	const go = (id: string) => {
		history.push(id);
		const node = nodes[id];
		const label = el('span', 'triage-label', 'Problem finder');
		label.append(el('span', 'triage-steps', `· question ${history.length}`));
		const answer = (next: string | Result) => () => (typeof next === 'string' ? go(next) : finish(next));
		const back = () => {
			history.pop();
			const prev = history.pop();
			prev ? go(prev) : showIntro();
		};
		render(
			[label, el('p', 'triage-title', node.q)],
			[button('Yes', answer(node.yes)), button('No', answer(node.no)), button('Back', back, 'triage-link triage-push'), button('Start again', showIntro, 'triage-link')],
		);
		focusFirst();
	};

	const finish = (res: Result) => {
		const back = () => {
			const prev = history.pop();
			prev ? go(prev) : showIntro();
		};
		if (res.type === '') {
			render(
				[
					el('span', 'triage-label', 'No match'),
					el('p', 'triage-title', "You've probably misunderstood the problem"),
					el('p', 'triage-text', 'Go back to your problem statement, take out the military language and any solution you were handed with it, and ask what is actually going wrong. Then try again, and take it to your mentors if it still doesn\'t fit.'),
				],
				[button('Start again', showIntro), button('Back', back, 'triage-link triage-push')],
			);
			focusFirst();
			return;
		}
		const more = el('p', 'triage-more');
		const link = el('a', '', `Read the ideas for ${res.type.toLowerCase()} problems`);
		link.href = `#${slug(res.type)}`;
		more.append(link);
		render(
			[
				el('span', 'triage-label', 'It sounds like'),
				el('p', 'triage-title', `${res.type} problem`),
				el('p', 'triage-text', `Start with: ${res.who} Problems often span two types, so go back and check whether another answer could also have been yes.`),
				more,
			],
			[button('Start again', showIntro), button('Back', back, 'triage-link triage-push')],
		);
		focusFirst();
	};

	showIntro();
}

const boxes = document.querySelectorAll<HTMLElement>('[data-triage]');
if (boxes.length) {
	const body = document.querySelector<HTMLElement>('[data-article-body]') ?? document.body;
	tagTargets(body);
	boxes.forEach(mount);
}
