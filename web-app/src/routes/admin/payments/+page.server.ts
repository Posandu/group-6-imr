import { paymentStatuses } from '#lib/constants.ts';
import { fail } from '@sveltejs/kit';
import { date, money } from '#lib/format.ts';
import {
	listPayments,
	paymentTotals,
	setPaymentStatus
} from '#lib/server/controllers/admin/payments.ts';
import { pageFrom, pagesOf } from '#lib/server/paging.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const q = (url.searchParams.get('q') ?? '').trim();
	const status = url.searchParams.get('status') ?? '';
	const page = pageFrom(url);
	const [totals, payments] = await Promise.all([paymentTotals(), listPayments(q, status, page)]);
	return {
		q,
		status,
		page,
		pages: pagesOf(payments),
		fees: money(totals.fees),
		count: totals.payments,
		attention: totals.attention,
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
		if (!paymentStatuses.includes(status)) return fail(400);
		await setPaymentStatus(Number(form.get('id')), status);
		return { toast: `Payment marked ${status.toLowerCase()}` };
	}
};
