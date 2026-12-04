import { assignment, d, date, money, project } from '#lib/server/demo.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	const mine = d.payments.filter(
		(p) => assignment(p.assignment_id)?.freelancer_id === locals.user?.id
	);
	const net = (p: (typeof mine)[number]) => p.amount - p.platform_fee;
	const total = (status: string) =>
		mine.filter((p) => p.payment_status === status).reduce((s, p) => s + net(p), 0);

	return {
		received: money(total('Completed')),
		pending: money(total('Pending') + total('On Hold')),
		payments: mine
			.toSorted((a, b) => b.transaction_date.localeCompare(a.transaction_date))
			.map((p) => ({
				id: p.payment_id,
				project: project(assignment(p.assignment_id)!.project_id)!.title,
				amount: money(net(p)),
				fee: money(p.platform_fee),
				date: date(p.transaction_date),
				status: p.payment_status
			}))
	};
};
