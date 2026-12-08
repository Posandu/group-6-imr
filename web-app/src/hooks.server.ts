import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { roles } from '#lib/roles.ts';
import { clearUser, getUser } from '#lib/server/auth.ts';
import { isActive } from '#lib/server/controllers/auth.ts';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = getUser(event.cookies);

	if (event.locals.user && !(await isActive(event.locals.user.id))) {
		clearUser(event.cookies);
		event.locals.user = null;
	}

	const section = event.url.pathname.split('/')[1];
	if ((roles as readonly string[]).includes(section) && event.locals.user?.role !== section) {
		redirect(303, '/login');
	}

	return resolve(event);
};
