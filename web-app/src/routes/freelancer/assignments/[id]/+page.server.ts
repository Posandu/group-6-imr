import { error } from '@sveltejs/kit';
import { date, money } from '#lib/format.ts';
import {
	getAssignment,
	hasReviewed,
	listAssignmentPayments
} from '#lib/server/controllers/freelancer/assignments.ts';
import { listAssignmentDisputes } from '#lib/server/controllers/disputes.ts';
import { disputeAction, disputeRows } from '#lib/server/dispute-action.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const id = Number(params.id);
	const a = await getAssignment(id, locals.user!.id);
	if (!a) error(404, 'Assignment not found');

	const [payments, reviewed, disputes] = await Promise.all([
		listAssignmentPayments(id),
		hasReviewed(id, locals.user!.id),
		listAssignmentDisputes(id)
	]);

	return {
		id: params.id,
		assignment: {
			project: a.project_title,
			client: a.client_name,
			start: date(a.start_date),
			end: date(a.due_date),
			daysLeft: a.days_left,
			amount: money(a.agreed_amount),
			paid: money(a.paid),
			paidPercent: Math.round((a.paid / a.agreed_amount) * 100),
			status: a.assignment_status
		},
		payments: payments.map((pm) => ({
			id: pm.payment_id,
			amount: money(pm.amount),
			date: date(pm.transaction_date),
			status: pm.payment_status
		})),
		reviewed,
		disputes: disputeRows(disputes)
	};
};

export const actions: Actions = {
	dispute: (event) => disputeAction(event, Number(event.params.id))
};
