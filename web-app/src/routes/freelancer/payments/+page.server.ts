import { date, money } from '#lib/format.ts';
import { listFreelancerPayments } from '#lib/server/controllers/freelancer/payments.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const payments = await listFreelancerPayments(locals.user!.id);
	const total = (status: string) =>
		payments.filter((p) => p.payment_status === status).reduce((s, p) => s + p.net_amount, 0);

	return {
		received: money(total('Completed')),
		pending: money(total('Pending')),
		payments: payments.map((p) => ({
			id: p.payment_id,
			project: p.project_title,
			amount: money(p.net_amount),
			fee: money(p.platform_fee),
			date: date(p.transaction_date),
			status: p.payment_status
		}))
	};
};
