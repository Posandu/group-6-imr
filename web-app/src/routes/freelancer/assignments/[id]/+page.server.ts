import { error } from '@sveltejs/kit';
import { date, money } from '#lib/format.ts';
import {
	completeAssignment,
	getAssignment,
	hasReviewed,
	listAssignmentPayments
} from '#lib/server/controllers/freelancer/assignments.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const id = Number(params.id);
	const a = await getAssignment(id, locals.user!.id);
	if (!a) error(404, 'Assignment not found');

	const [payments, reviewed] = await Promise.all([
		listAssignmentPayments(id),
		hasReviewed(id, locals.user!.id)
	]);

	return {
		id: params.id,
		assignment: {
			project: a.project_title,
			client: a.client_name,
			start: date(a.start_date),
			end: date(a.end_date),
			amount: money(a.agreed_amount),
			paid: money(a.paid),
			status: a.assignment_status
		},
		payments: payments.map((pm) => ({
			id: pm.payment_id,
			amount: money(pm.amount),
			date: date(pm.transaction_date),
			status: pm.payment_status
		})),
		reviewed
	};
};

export const actions: Actions = {
	complete: async ({ params, locals }) => {
		await completeAssignment(Number(params.id), locals.user!.id);
		return { success: true };
	}
};
