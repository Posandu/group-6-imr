import { redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	default: () => {
		redirect(303, '/client/projects');
	}
};
