import { client, d } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	const id = locals.user?.id ?? 0;
	return {
		profile: client(id),
		phone: d.users.find((u) => u.user_id === id)?.phone ?? ''
	};
};

export const actions: Actions = {
	default: () => {
		return { success: true };
	}
};
