import { budget, category, d, date, requirementsOf } from '#lib/server/demo.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	const categoryId = Number(url.searchParams.get('category')) || 0;
	const skill = (url.searchParams.get('skill') ?? '').trim().toLowerCase();

	const projects = d.projects
		.filter((p) => p.project_status === 'Open')
		.filter((p) => !categoryId || p.category_id === categoryId)
		.filter(
			(p) =>
				!skill ||
				requirementsOf(p.project_id).some((s) => s.skill_name.toLowerCase().includes(skill))
		)
		.map((p) => ({
			id: p.project_id,
			title: p.title,
			area: category(p.category_id).category_name,
			budget: budget(p),
			deadline: date(p.deadline)
		}));

	return {
		category: categoryId ? String(categoryId) : '',
		skill: url.searchParams.get('skill') ?? '',
		categories: d.aiCategories,
		projects
	};
};
