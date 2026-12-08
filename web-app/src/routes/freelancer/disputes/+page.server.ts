import { userDisputes } from '#lib/server/disputes.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => ({
	disputes: await userDisputes(locals.user!.id, 'freelancer')
});
