import { money } from '#lib/format.ts';
import {
	getFreelancerProfile,
	listFreelancerSkills,
	listServices
} from '#lib/server/controllers/freelancer/profile.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const id = locals.user!.id;
	const [profile, skills, services] = await Promise.all([
		getFreelancerProfile(id),
		listFreelancerSkills(id),
		listServices(id)
	]);

	return {
		profile,
		skills: skills.map((s) => s.skill_name),
		services: services.map((s) => ({
			id: s.service_id,
			title: s.service_title,
			category: s.category_name,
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
