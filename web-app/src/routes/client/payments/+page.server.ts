import { d, date, freelancer, money, paidFor, project } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	const mine = d.assignments.filter((a) => project(a.project_id)?.client_id === locals.user?.id);

	return {
		assignments: mine.map((a) => ({
			id: a.assignment_id,
			label: `${project(a.project_id)!.title} (${freelancer(a.freelancer_id).full_name})`,
			outstanding: a.agreed_amount - paidFor(a.assignment_id)
		})),
		payments: d.payments
			.filter((p) => mine.some((a) => a.assignment_id === p.assignment_id))
			.toSorted((a, b) => b.transaction_date.localeCompare(a.transaction_date))
			.map((p) => {
				const a = mine.find((x) => x.assignment_id === p.assignment_id)!;
				return {
					id: p.payment_id,
					project: project(a.project_id)!.title,
					freelancer: freelancer(a.freelancer_id).full_name,
					amount: money(p.amount),
					method: p.payment_method,
					date: date(p.transaction_date),
					outstanding: money(a.agreed_amount - paidFor(a.assignment_id)),
					status: p.payment_status
				};
			})
	};
};

export const actions: Actions = {
	default: () => {
		return { success: true };
	}
};
