import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	return { id: params.id };
};

export const actions: Actions = {
	submitProposal: ({ locals }) => {
		if (locals.user?.role !== 'freelancer') return fail(403);
		return { success: true };
	}
};
