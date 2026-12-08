import { skillLevels } from '#lib/constants.ts';
import { fail } from '@sveltejs/kit';
import { money, rating } from '#lib/format.ts';
import { getPublicFreelancer, listReviewsFor } from '#lib/server/controllers/freelancers.ts';
import { reviewRows } from '#lib/server/reviews.ts';
import { setUser } from '#lib/server/auth.ts';
import { listCategories } from '#lib/server/controllers/categories.ts';
import {
	addFreelancerSkill,
	addService,
	getFreelancerProfile,
	listFreelancerSkills,
	listOtherSkills,
	listServices,
	removeFreelancerSkill,
	removeService,
	saveFreelancerProfile
} from '#lib/server/controllers/freelancer/profile.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const id = locals.user!.id;
	const [profile, skills, otherSkills, services, categories, reviews, summary] = await Promise.all([
		getFreelancerProfile(id),
		listFreelancerSkills(id),
		listOtherSkills(id),
		listServices(id),
		listCategories(),
		listReviewsFor(id),
		getPublicFreelancer(id)
	]);

	return {
		profile,
		reviews: reviewRows(reviews),
		rating: rating(summary?.avg_rating ?? null),
		skills: skills.map((s) => ({ id: s.skill_id, name: s.skill_name, level: s.proficiency_level })),
		otherSkills,
		categories,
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
	save: async ({ request, locals, cookies }) => {
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();
		const rate = form.get('rate') ? Number(form.get('rate')) : null;
		const experience = Number(form.get('experience') || 0);
		if (!name) return fail(400, { message: 'Name is required' });
		if ((rate != null && rate < 0) || experience < 0)
			return fail(400, { message: "Rate and experience can't be negative" });

		await saveFreelancerProfile(locals.user!.id, {
			name,
			phone: String(form.get('phone') ?? '').trim(),
			bio: String(form.get('bio') ?? '').trim(),
			rate,
			experience
		});
		setUser(cookies, { ...locals.user!, name });
		return { toast: 'Profile saved' };
	},
	addSkill: async ({ request, locals }) => {
		const form = await request.formData();
		const level = String(form.get('level'));
		if (!skillLevels.includes(level)) return fail(400, { message: 'Pick a level' });
		await addFreelancerSkill(locals.user!.id, Number(form.get('skill')), level);
		return { toast: 'Skill added' };
	},
	removeSkill: async ({ request, locals }) => {
		const form = await request.formData();
		await removeFreelancerSkill(locals.user!.id, Number(form.get('skill')));
		return { toast: 'Skill removed' };
	},
	addService: async ({ request, locals }) => {
		const form = await request.formData();
		const title = String(form.get('service') ?? '').trim();
		const price = Number(form.get('price'));
		const days = Number(form.get('days'));
		if (!title || !(price > 0) || !(days > 0))
			return fail(400, { message: 'Service needs a title, price and delivery days' });

		await addService(locals.user!.id, {
			title,
			description: String(form.get('description') ?? '').trim(),
			categoryId: Number(form.get('category')),
			price,
			days
		});
		return { toast: 'Service added' };
	},
	removeService: async ({ request, locals }) => {
		const form = await request.formData();
		await removeService(locals.user!.id, Number(form.get('id')));
		return { toast: 'Service removed' };
	}
};
