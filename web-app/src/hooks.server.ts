import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { roles } from '#lib/roles.ts';
import { getUser } from '#lib/server/auth.ts';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = getUser(event.cookies);

	const section = event.url.pathname.split('/')[1];
	if ((roles as readonly string[]).includes(section) && event.locals.user?.role !== section) {
		redirect(303, '/login');
	}

	return resolve(event);
};
