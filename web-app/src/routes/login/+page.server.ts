import { fail, redirect } from '@sveltejs/kit';
import { homes } from '#lib/roles.ts';
import { checkPassword, setUser } from '#lib/server/auth.ts';
import { findAccount, listAccounts } from '#lib/server/controllers/auth.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const accounts = await listAccounts();
	return { accounts: accounts.map(({ name, email, role }) => ({ name, email, role })) };
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form = await request.formData();
		const demo = form.get('account');

		// demo account buttons skip the password
		if (typeof demo === 'string') {
			const account = await findAccount(demo);
			if (!account) return fail(400, { message: 'Account not found' });
			setUser(cookies, { id: account.id, name: account.name, role: account.role });
			redirect(303, homes[account.role]);
		}

		const email = String(form.get('email') ?? '');
		const password = String(form.get('password') ?? '');
		const role = form.get('role');

		const account = await findAccount(email);
		if (!account || account.role !== role || !checkPassword(password, account.password_hash))
			return fail(400, { message: 'Wrong email, password or role' });

		setUser(cookies, { id: account.id, name: account.name, role: account.role });
		redirect(303, homes[account.role]);
	}
};
