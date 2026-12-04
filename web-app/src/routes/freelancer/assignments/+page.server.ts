import { client, d, date, money, paidFor, project } from '#lib/server/demo.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	return {
		assignments: d.assignments
			.filter((a) => a.freelancer_id === locals.user?.id)
			.map((a) => {
				const p = project(a.project_id)!;
				const c = client(p.client_id);
				return {
					id: a.assignment_id,
					project: p.title,
					client: c.organization_name ?? c.display_name,
					amount: money(a.agreed_amount),
					paidPercent: Math.round((paidFor(a.assignment_id) / a.agreed_amount) * 100),
					due: date(a.end_date),
					status: a.assignment_status
				};
			})
	};
};
