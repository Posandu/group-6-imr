import { assignment, client, d, date, freelancer, money, project } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		fees: money(
			d.payments
				.filter((p) => p.payment_status === 'Completed')
				.reduce((s, p) => s + p.platform_fee, 0)
		),
		payments: d.payments
			.toSorted((a, b) => b.transaction_date.localeCompare(a.transaction_date))
			.map((p) => {
				const a = assignment(p.assignment_id)!;
				const pr = project(a.project_id)!;
				const c = client(pr.client_id);
				return {
					id: p.payment_id,
					project: pr.title,
					client: c.organization_name ?? c.display_name,
					freelancer: freelancer(a.freelancer_id).full_name,
					amount: money(p.amount),
					fee: money(p.platform_fee),
					method: p.payment_method,
					date: date(p.transaction_date),
					status: p.payment_status
				};
			})
	};
};

export const actions: Actions = {
	setStatus: () => {}
};
