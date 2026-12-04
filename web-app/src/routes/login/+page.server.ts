import { fail, redirect } from '@sveltejs/kit';
import { homes, roles, type Role } from '#lib/roles.ts';
import { setUser } from '#lib/server/auth.ts';
import { d, demoLogin, roleOf, userName } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		accounts: d.users.map((u) => ({
			email: u.email,
			name: userName(u.user_id),
			role: roleOf(u.user_id)
		}))
	};
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const form = await request.formData();

		const demoUser = d.users.find((u) => u.email === form.get('account'));
		const demoRole = demoUser && roleOf(demoUser.user_id);
		if (demoRole) {
			setUser(cookies, demoLogin(demoUser.email, demoRole));
			redirect(303, homes[demoRole]);
		}

		const email = form.get('email');
		const role = form.get('role') as Role;

		if (typeof email !== 'string' || !email || !roles.includes(role))
			return fail(400, { message: 'Email and role are required' });

		setUser(cookies, demoLogin(email, role));
		redirect(303, homes[role]);
	}
};
