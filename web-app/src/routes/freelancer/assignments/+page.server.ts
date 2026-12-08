import { date, money, rating } from '#lib/format.ts';
import { freelancerSummary } from '#lib/server/controllers/dashboards.ts';
import { listAssignments } from '#lib/server/controllers/freelancer/assignments.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const [assignments, s] = await Promise.all([
		listAssignments(locals.user!.id),
		freelancerSummary(locals.user!.id)
	]);
	return {
		summary: {
			active: s.active_projects,
			completed: s.completed_projects,
			earned: money(s.total_earned),
			pending: s.pending,
			sent: s.proposals_submitted,
			rating: rating(s.avg_rating)
		},
		assignments: assignments.map((a) => ({
			id: a.assignment_id,
			project: a.project_title,
			client: a.client_name,
			amount: money(a.agreed_amount),
			paidPercent: Math.round((a.paid / a.agreed_amount) * 100),
			due: date(a.due_date),
			daysLeft: a.days_left,
			status: a.assignment_status
		}))
	};
};
