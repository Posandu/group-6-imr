import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	return { role: url.searchParams.get('role') ?? '' };
};

export const actions: Actions = {
	activate: () => {},
	suspend: () => {},
	delete: () => {}
};
