import { getClientProfile } from '#lib/server/controllers/client/profile.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const profile = await getClientProfile(locals.user!.id);
	return { profile, phone: profile?.phone ?? '' };
};

export const actions: Actions = {
	default: () => {
		return { success: true };
	}
};
