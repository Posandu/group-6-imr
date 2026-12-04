import { d, date, money, project } from '#lib/server/demo.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	return {
		proposals: d.proposals
			.filter((p) => p.freelancer_id === locals.user?.id)
			.toSorted((a, b) => b.submitted_at.localeCompare(a.submitted_at))
			.map((p) => ({
				id: p.proposal_id,
				projectId: p.project_id,
				project: project(p.project_id)!.title,
				bid: money(p.bid_amount),
				days: p.estimated_days,
				submitted: date(p.submitted_at),
				status: p.proposal_status
			}))
	};
};
