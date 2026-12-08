import { budget, date } from '#lib/format.ts';
import { listCategories } from '#lib/server/controllers/categories.ts';
import {
	listOpenProjects,
	projectSorts,
	type ProjectSort
} from '#lib/server/controllers/projects.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const categoryId = Number(url.searchParams.get('category')) || 0;
	const skill = (url.searchParams.get('skill') ?? '').trim();
	const asked = url.searchParams.get('sort') ?? '';
	const sort: ProjectSort = asked in projectSorts ? (asked as ProjectSort) : 'newest';

	const [categories, projects] = await Promise.all([
		listCategories(),
		listOpenProjects(categoryId, skill, sort)
	]);

	return {
		category: categoryId ? String(categoryId) : '',
		skill,
		sort,
		categories,
		projects: projects.map((p) => ({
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
