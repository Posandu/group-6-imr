import { d, date, roleOf, userName } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	const role = url.searchParams.get('role') ?? '';
	return {
		role,
		users: d.users
			.map((u) => ({
				id: u.user_id,
				name: userName(u.user_id),
				email: u.email,
				role: roleOf(u.user_id),
				status: u.account_status,
				joined: date(u.created_at)
			}))
			.filter((u) => !role || u.role === role)
	};
};

export const actions: Actions = {
	activate: () => {},
	suspend: () => {},
	delete: () => {}
};
