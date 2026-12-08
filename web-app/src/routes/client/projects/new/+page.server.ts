import { skillLevels } from '#lib/constants.ts';
import { fail, redirect } from '@sveltejs/kit';
import { money } from '#lib/format.ts';
import { listCategories } from '#lib/server/controllers/categories.ts';
import { listSkills, registerProject } from '#lib/server/controllers/client/projects.ts';
import { getService, serviceSkills } from '#lib/server/controllers/services.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const serviceId = Number(url.searchParams.get('service')) || 0;
	const [categories, skills, service, picked] = await Promise.all([
		listCategories(),
		listSkills(),
		serviceId ? getService(serviceId) : null,
		serviceId ? serviceSkills(serviceId) : []
	]);

	const deadline = service
		? new Date(Date.now() + (service.delivery_days + 7) * 86400000).toISOString().slice(0, 10)
		: '';

	return {
		categories,
		skills: skills.map((s) => ({
			...s,
			level: picked.find((p) => p.skill_id === s.skill_id) ? 'Intermediate' : ''
		})),
		service: service && {
			id: service.service_id,
			title: service.service_title,
			freelancer: service.freelancer_name,
			freelancerId: service.freelancer_id,
			price: money(service.base_price),
			categoryId: service.category_id,
			budgetMin: service.base_price,
			budgetMax: Math.round(service.base_price * 1.2),
			description: service.description ?? '',
			deadline
		}
	};
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const form = await request.formData();
		const title = String(form.get('title') ?? '').trim();
		const description = String(form.get('description') ?? '').trim();
		const budgetMin = Number(form.get('budget_min'));
		const budgetMax = Number(form.get('budget_max'));

		// each skill has its own select named skill_<id>: empty, a level, or "level|optional"
		const skills = [...form.entries()]
			.filter(([k]) => k.startsWith('skill_'))
			.map(([k, v]) => {
				const [level, optional] = String(v).split('|');
				return { id: Number(k.slice(6)), level, mandatory: !optional };
			})
			.filter((s) => skillLevels.includes(s.level));

		if (!title || !description)
			return fail(400, { message: 'Title and requirements are required' });
		if (!(budgetMin > 0) || budgetMax < budgetMin)
			return fail(400, { message: 'Max budget must be at least the min budget' });
		if (!skills.some((s) => s.mandatory))
			return fail(400, { message: 'Pick at least one required skill' });

		const id = await registerProject({
			clientId: locals.user!.id,
			categoryId: Number(form.get('category')),
			title,
			description,
			budgetMin,
			budgetMax,
			deadline: String(form.get('deadline')),
			skills,
			serviceId: Number(form.get('service')) || null
		});
		redirect(303, `/client/projects/${id}/proposals`);
	}
};
