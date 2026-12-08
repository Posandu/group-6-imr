import { fail, redirect } from '@sveltejs/kit';
import { listCategories } from '#lib/server/controllers/categories.ts';
import { listSkills, registerProject } from '#lib/server/controllers/client/projects.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [categories, skills] = await Promise.all([listCategories(), listSkills()]);
	return { categories, skills };
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const form = await request.formData();
		const title = String(form.get('title') ?? '').trim();
		const description = String(form.get('description') ?? '').trim();
		const budgetMin = Number(form.get('budget_min'));
		const budgetMax = Number(form.get('budget_max'));
		const skillIds = form.getAll('skills').map(Number);

		if (!title || !description)
			return fail(400, { message: 'Title and requirements are required' });
		if (!(budgetMin > 0) || budgetMax < budgetMin)
			return fail(400, { message: 'Max budget must be at least the min budget' });
		if (!skillIds.length) return fail(400, { message: 'Pick at least one skill' });

		const id = await registerProject({
			clientId: locals.user!.id,
			categoryId: Number(form.get('category')),
			title,
			description,
			budgetMin,
			budgetMax,
			deadline: String(form.get('deadline')),
			skillIds
		});
		redirect(303, `/client/projects/${id}/proposals`);
	}
};
