import { budget, date } from '#lib/format.ts';
import { listCategories } from '#lib/server/controllers/categories.ts';
import { listOpenProjects } from '#lib/server/controllers/projects.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const categoryId = Number(url.searchParams.get('category')) || 0;
	const skill = (url.searchParams.get('skill') ?? '').trim();

	const [categories, projects] = await Promise.all([
		listCategories(),
		listOpenProjects(categoryId, skill)
	]);

	return {
		category: categoryId ? String(categoryId) : '',
		skill,
		categories,
		projects: projects.map((p) => ({
			id: p.project_id,
			title: p.title,
			area: p.category_name,
			budget: budget(p.budget_min, p.budget_max),
			deadline: date(p.deadline)
		}))
	};
};
