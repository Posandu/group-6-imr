import { redirect } from '@sveltejs/kit';
import { homes } from '#lib/roles.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	redirect(303, locals.user ? homes[locals.user.role] : '/projects');
};
