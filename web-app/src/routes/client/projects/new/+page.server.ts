import { redirect } from '@sveltejs/kit';
import { listCategories } from '#lib/server/controllers/categories.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	return { categories: await listCategories() };
};

export const actions: Actions = {
	default: () => {
		redirect(303, '/client/projects');
	}
};
