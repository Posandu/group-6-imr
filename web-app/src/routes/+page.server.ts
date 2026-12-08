import { redirect } from '@sveltejs/kit';
import { budget, date, money, rating } from '#lib/format.ts';
import { homes } from '#lib/roles.ts';
import {
	categoriesWithOpenProjects,
	featuredFreelancers,
	homeStats
} from '#lib/server/controllers/home.ts';
import { listOpenProjects } from '#lib/server/controllers/projects.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) redirect(303, homes[locals.user.role]);

	const [stats, categories, freelancers, projects] = await Promise.all([
		homeStats(),
		categoriesWithOpenProjects(),
		featuredFreelancers(),
		listOpenProjects(0, '', 'newest')
	]);

	return {
		stats: { ...stats, paid_out: money(stats.paid_out) },
		categories,
		freelancers: freelancers.map((f) => ({
			id: f.freelancer_id,
			name: f.freelancer_name,
			bio: f.bio,
			experience: f.experience_years,
			skills: f.skills ? (f.skills as string).split('|') : [],
			rate: f.hourly_rate == null ? '' : money(f.hourly_rate) + '/h',
			rating: rating(f.avg_rating),
			note: `${f.completed_projects} completed`
		})),
		projects: projects.slice(0, 6).map((p) => ({
			id: p.project_id,
			title: p.title,
			summary: p.summary,
			client: p.client_name,
			skills: p.skills ? (p.skills as string).split('|') : [],
			area: p.category_name,
			budget: budget(p.budget_min, p.budget_max),
			deadline: date(p.deadline),
			proposals: p.proposals
		}))
	};
};
