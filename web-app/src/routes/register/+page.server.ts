import { fail, redirect } from '@sveltejs/kit';
import { homes, roles, type Role } from '#lib/roles.ts';
import { hashPassword, setUser } from '#lib/server/auth.ts';
import { findAccount, registerUser } from '#lib/server/controllers/auth.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');
		const role = form.get('role') as Role;

		if (!name || !email || !password || !roles.includes(role))
			return fail(400, { message: 'Name, email, password and role are required' });

		if (await findAccount(email)) return fail(400, { message: 'That email is already registered' });

		const id = await registerUser(name, email, hashPassword(password), role);
		setUser(cookies, { id, name, role });
		redirect(303, homes[role]);
	}
};
