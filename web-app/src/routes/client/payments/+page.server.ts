import { paymentMethods } from '#lib/constants.ts';
import { fail } from '@sveltejs/kit';
import { date, money } from '#lib/format.ts';
import {
	listClientAssignments,
	listClientPayments,
	makePayment
} from '#lib/server/controllers/client/payments.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const [assignments, payments] = await Promise.all([
		listClientAssignments(locals.user!.id),
		listClientPayments(locals.user!.id)
	]);

	return {
		assignments: assignments.map((a) => ({
			id: a.assignment_id,
			label: `${a.project_title} (${a.freelancer_name})`,
			outstanding: a.outstanding_amount
		})),
		payments: payments.map((p) => ({
			id: p.payment_id,
			project: p.project_title,
			freelancer: p.freelancer_name,
			amount: money(p.amount),
			method: p.payment_method,
			date: date(p.transaction_date),
			outstanding: money(p.outstanding_amount),
			status: p.payment_status
		}))
	};
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const form = await request.formData();
		const amount = Number(form.get('amount'));
		const method = String(form.get('method'));
		if (!(amount > 0)) return fail(400, { message: 'Enter an amount' });
		if (!paymentMethods.includes(method)) return fail(400, { message: 'Pick a payment method' });

		const saved = await makePayment(
			Number(form.get('assignment')),
			locals.user!.id,
			amount,
			method
		);
		if (!saved) return fail(400, { message: "Not saved, it's more than the amount still owed" });
		return { toast: `Paid ${money(amount)}` };
	}
};
