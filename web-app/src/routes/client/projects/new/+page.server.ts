import { redirect } from '@sveltejs/kit';
import { d } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return { categories: d.aiCategories };
};

export const actions: Actions = {
	default: () => {
		redirect(303, '/client/projects');
	}
};
