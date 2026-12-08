import { date } from '#lib/format.ts';
import { listUsers } from '#lib/server/controllers/admin/users.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const role = url.searchParams.get('role') ?? '';
	const users = await listUsers(role);
	return {
		role,
		users: users.map((u) => ({
			id: u.user_id,
			name: u.full_name,
			email: u.email,
			role: u.role,
			status: u.account_status,
			joined: date(u.created_at)
		}))
	};
};

export const actions: Actions = {
	activate: () => {},
	suspend: () => {},
	delete: () => {}
};
