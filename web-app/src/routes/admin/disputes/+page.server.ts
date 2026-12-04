import { assignment, d, date, project, userName } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		disputes: d.disputes
			.toSorted((a, b) => b.created_at.localeCompare(a.created_at))
			.map((x) => {
				const a = assignment(x.assignment_id)!;
				const p = project(a.project_id)!;
				const against = x.raised_by_user_id === a.freelancer_id ? p.client_id : a.freelancer_id;
				return {
					id: x.dispute_id,
					raisedBy: userName(x.raised_by_user_id),
					against: userName(against),
					project: p.title,
					reason: x.reason,
					handledBy: userName(x.handled_by_staff_id),
					opened: date(x.created_at),
					resolved: date(x.resolved_at),
					status: x.dispute_status
				};
			})
	};
};

export const actions: Actions = {
	resolve: () => {}
};
