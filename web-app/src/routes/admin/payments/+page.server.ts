import { fail } from '@sveltejs/kit';
import { date, money } from '#lib/format.ts';
import {
	listPayments,
	setPaymentStatus,
	totalFees
} from '#lib/server/controllers/admin/payments.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [fees, payments] = await Promise.all([totalFees(), listPayments()]);
	return {
		fees: money(fees),
		payments: payments.map((p) => ({
			id: p.payment_id,
			project: p.project_title,
			client: p.client_name,
			freelancer: p.freelancer_name,
			amount: money(p.amount),
			fee: money(p.platform_fee),
			method: p.payment_method,
			date: date(p.transaction_date),
			status: p.payment_status
		}))
	};
};

export const actions: Actions = {
	setStatus: async ({ request }) => {
		const form = await request.formData();
		const status = String(form.get('status'));
		if (!['Pending', 'Completed', 'Failed', 'Refunded'].includes(status)) return fail(400);
		await setPaymentStatus(Number(form.get('id')), status);
	}
};
