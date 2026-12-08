import { fail } from '@sveltejs/kit';
import { date } from '#lib/format.ts';
import { sqlError } from '#lib/server/db.ts';
import { deleteUser, listUsers, setUserStatus } from '#lib/server/controllers/admin/users.ts';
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

const userId = async (request: Request) => Number((await request.formData()).get('id'));

export const actions: Actions = {
	activate: async ({ request }) => {
		await setUserStatus(await userId(request), 'Active');
	},
	suspend: async ({ request, locals }) => {
		const id = await userId(request);
		if (id === locals.user!.id) return fail(400, { message: "You can't suspend yourself" });
		await setUserStatus(id, 'Suspended');
	},
	delete: async ({ request, locals }) => {
		const id = await userId(request);
		if (id === locals.user!.id) return fail(400, { message: "You can't delete yourself" });
		try {
			await deleteUser(id);
		} catch (err) {
			if (sqlError(err) === 547)
				return fail(400, {
					message: 'This user has activity on the platform, suspend them instead'
				});
			throw err;
		}
	}
};
