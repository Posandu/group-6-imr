import { fail, redirect } from '@sveltejs/kit';
import { homes } from '#lib/roles.ts';
import { checkPassword, setUser } from '#lib/server/auth.ts';
import { findAccount } from '#lib/server/controllers/auth.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');

		const account = await findAccount(email);
		if (!account || !checkPassword(password, account.password_hash))
			return fail(400, { message: 'Wrong email or password' });

		setUser(cookies, { id: account.id, name: account.name, role: account.role });
		redirect(303, homes[account.role]);
	}
};
