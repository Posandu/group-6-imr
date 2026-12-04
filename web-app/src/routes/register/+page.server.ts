import { fail, redirect } from '@sveltejs/kit';
import { homes, roles, type Role } from '#lib/roles.ts';
import { setUser } from '#lib/server/auth.ts';
import { demoLogin } from '#lib/server/demo.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form = await request.formData();
		const name = form.get('name');
		const role = form.get('role') as Role;

		if (typeof name !== 'string' || !name || !roles.includes(role))
			return fail(400, { message: 'Name and role are required' });

		setUser(cookies, demoLogin(String(form.get('email') ?? ''), role));
		redirect(303, homes[role]);
	}
};
