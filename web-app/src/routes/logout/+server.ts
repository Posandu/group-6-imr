import { redirect } from '@sveltejs/kit';
import { clearUser } from '#lib/server/auth.ts';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = ({ cookies }) => {
	clearUser(cookies);
	redirect(303, '/login');
};
