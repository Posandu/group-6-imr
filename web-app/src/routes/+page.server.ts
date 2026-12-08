import { redirect } from '@sveltejs/kit';
import { money, plural, rating } from '#lib/format.ts';
import { freelancerCard, projectCard } from '#lib/server/cards.ts';
import { homes } from '#lib/roles.ts';
import {
	categoriesWithOpenProjects,
	featuredFreelancers,
	homeStats
} from '#lib/server/controllers/home.ts';
import { listOpenProjects } from '#lib/server/controllers/projects.ts';
import { listServices } from '#lib/server/controllers/services.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) redirect(303, homes[locals.user.role]);

	const [stats, categories, freelancers, projects, services] = await Promise.all([
		homeStats(),
		categoriesWithOpenProjects(),
		featuredFreelancers(),
		listOpenProjects(0, '', 'newest'),
		listServices(0, '')
	]);

	return {
		stats: { ...stats, paid_out: money(stats.paid_out) },
		categories,
		freelancers: freelancers.map((f) => freelancerCard(f, `${f.completed_projects} completed`)),
		projects: projects.slice(0, 4).map(projectCard),
		services: services.slice(0, 3).map((s) => ({
			id: s.service_id,
			title: s.service_title,
			description: s.description,
			category: s.category_name,
			price: money(s.base_price),
			days: plural(s.delivery_days, 'day'),
			freelancerId: s.freelancer_id,
			freelancer: s.freelancer_name,
			rating: rating(s.avg_rating)
		}))
	};
};
