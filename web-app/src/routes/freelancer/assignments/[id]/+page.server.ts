import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	return { id: params.id };
};

export const actions: Actions = {
	updateProgress: () => {
		return { success: true };
	},
	completeMilestone: () => {}
};
