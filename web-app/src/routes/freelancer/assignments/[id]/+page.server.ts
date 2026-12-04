import { error } from '@sveltejs/kit';
import { assignment, client, d, date, money, paidFor, project } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params, locals }) => {
	const a = assignment(Number(params.id));
	if (!a || a.freelancer_id !== locals.user?.id) error(404, 'Assignment not found');
	const p = project(a.project_id)!;
	const c = client(p.client_id);

	return {
		id: params.id,
		assignment: {
			project: p.title,
			client: c.organization_name ?? c.display_name,
			start: date(a.start_date),
			end: date(a.end_date),
			amount: money(a.agreed_amount),
			paid: money(paidFor(a.assignment_id)),
			status: a.assignment_status
		},
		payments: d.payments
			.filter((pm) => pm.assignment_id === a.assignment_id)
			.map((pm) => ({
				id: pm.payment_id,
				amount: money(pm.amount),
				date: date(pm.transaction_date),
				status: pm.payment_status
			})),
		reviewed: d.reviews.some((r) => r.assignment_id === a.assignment_id)
	};
};

export const actions: Actions = {
	updateProgress: () => {
		return { success: true };
	},
	completeMilestone: () => {}
};
