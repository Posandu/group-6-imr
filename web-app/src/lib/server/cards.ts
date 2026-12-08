import { budget, date, money, rating } from '#lib/format.ts';

type Row = Record<string, any>;

const list = (s: string | null) => (s ? s.split('|') : []);

export const projectCard = (p: Row) => ({
	id: p.project_id as number,
	title: p.title as string,
	summary: p.summary as string,
	client: p.client_name as string,
	skills: list(p.skills),
	area: p.category_name as string,
	budget: budget(p.budget_min, p.budget_max),
	deadline: date(p.deadline),
	proposals: p.proposals as number
});

export const freelancerCard = (f: Row, note = '') => ({
	id: f.freelancer_id as number,
	name: f.freelancer_name as string,
	bio: f.bio as string | null,
	experience: f.experience_years as number,
	skills: list(f.skills),
	rate: f.hourly_rate == null ? '–' : money(f.hourly_rate) + '/h',
	rating: rating(f.avg_rating),
	note
});
