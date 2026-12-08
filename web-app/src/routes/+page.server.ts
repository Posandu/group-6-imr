import { redirect } from '@sveltejs/kit';
import { money } from '#lib/format.ts';
import { freelancerCard, projectCard } from '#lib/server/cards.ts';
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
		freelancers: freelancers.map((f) => freelancerCard(f, `${f.completed_projects} completed`)),
		projects: projects.slice(0, 6).map(projectCard)
	};
};
