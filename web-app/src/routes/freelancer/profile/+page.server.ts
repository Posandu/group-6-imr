import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {};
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
