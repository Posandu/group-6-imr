import { listCategoriesWithCounts, listSkills } from '#lib/server/controllers/admin/skills.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [categories, skills] = await Promise.all([listCategoriesWithCounts(), listSkills()]);
	return { categories, skills };
};

export const actions: Actions = {
	addSkill: () => {},
	updateSkill: () => {},
	deleteSkill: () => {},
	addCategory: () => {},
	updateCategory: () => {},
	deleteCategory: () => {}
};
