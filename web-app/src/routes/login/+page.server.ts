import { fail, redirect } from '@sveltejs/kit';
import { homes, roles, type Role } from '#lib/roles.ts';
import { setUser } from '#lib/server/auth.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form = await request.formData();
		const email = form.get('email');
		const role = form.get('role') as Role;

		if (typeof email !== 'string' || !email || !roles.includes(role))
			return fail(400, { message: 'Email and role are required' });

		setUser(cookies, { id: 0, name: email, role });
		redirect(303, homes[role]);
	}
};
