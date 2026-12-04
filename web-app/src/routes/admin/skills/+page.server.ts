import { d } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		categories: d.aiCategories.map((c) => ({
			...c,
			skills: d.aiSkills.filter((s) => s.category_id === c.category_id).length
		})),
		skills: d.aiSkills.map((s) => ({
			...s,
			category: d.aiCategories.find((c) => c.category_id === s.category_id)!.category_name,
			freelancers: d.freelancerSkills.filter((fs) => fs.skill_id === s.skill_id).length
		}))
	};
};

export const actions: Actions = {
	addSkill: () => {},
	updateSkill: () => {},
	deleteSkill: () => {},
	addCategory: () => {},
	updateCategory: () => {},
	deleteCategory: () => {}
};
