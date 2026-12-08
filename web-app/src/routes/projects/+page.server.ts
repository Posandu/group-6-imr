import { projectCard } from '#lib/server/cards.ts';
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
		projects: projects.map(projectCard)
	};
};
