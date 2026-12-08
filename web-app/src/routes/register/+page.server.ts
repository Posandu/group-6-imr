import { fail, redirect } from '@sveltejs/kit';
import { homes } from '#lib/roles.ts';
import { hashPassword, setUser } from '#lib/server/auth.ts';
import { registerUser } from '#lib/server/controllers/auth.ts';
import { sqlError } from '#lib/server/db.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');
		const role = form.get('role');

		if (!name || !email || !password || (role !== 'freelancer' && role !== 'client'))
			return fail(400, { message: 'Name, email, password and role are required' });

		let id: number;
		try {
			id = await registerUser(name, email, hashPassword(password), role);
		} catch (err) {
			if (sqlError(err) === 2627 || sqlError(err) === 2601)
				return fail(400, { message: 'That email is already registered' });
			throw err;
		}
		setUser(cookies, { id, name, role });
		redirect(303, homes[role]);
	}
};
