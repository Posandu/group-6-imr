import { category, d, freelancer, money, skillsOf } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	const id = locals.user?.id ?? 0;
	const f = freelancer(id);
	return {
		profile: f,
		skills: skillsOf(id).map((s) => s.skill_name),
		services: d.aiServices
			.filter((s) => s.freelancer_id === id)
			.map((s) => ({
				id: s.service_id,
				title: s.service_title,
				category: category(s.category_id).category_name,
				price: money(s.base_price),
				days: s.delivery_days,
				active: s.is_active
			}))
	};
};

export const actions: Actions = {
	save: () => {
		return { success: true };
	},
	addSkill: () => {},
	removeSkill: () => {},
	addService: () => {},
	removeService: () => {}
};
