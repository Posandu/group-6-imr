import { date, money } from '#lib/format.ts';
import { listAssignments } from '#lib/server/controllers/freelancer/assignments.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const assignments = await listAssignments(locals.user!.id);
	return {
		assignments: assignments.map((a) => ({
			id: a.assignment_id,
			project: a.project_title,
			client: a.client_name,
			amount: money(a.agreed_amount),
			paidPercent: Math.round((a.paid / a.agreed_amount) * 100),
			due: date(a.end_date),
			status: a.assignment_status
		}))
	};
};
