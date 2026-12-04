import { error } from '@sveltejs/kit';
import { averageRating, d, date, freelancer, money, project } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params, locals }) => {
	const p = project(Number(params.id));
	if (!p || p.client_id !== locals.user?.id) error(404, 'Project not found');
	const assigned = d.assignments.find((a) => a.project_id === p.project_id);

	return {
		id: params.id,
		title: p.title,
		open: p.project_status === 'Open',
		reviewAssignment:
			assigned?.assignment_status === 'Completed' &&
			!d.reviews.some((r) => r.assignment_id === assigned.assignment_id)
				? assigned.assignment_id
				: null,
		proposals: d.proposals
			.filter((pr) => pr.project_id === p.project_id)
			.map((pr) => {
				const rating = averageRating(pr.freelancer_id);
				return {
					id: pr.proposal_id,
					freelancer: freelancer(pr.freelancer_id).full_name,
					rating: rating?.toFixed(1) ?? null,
					bid: money(pr.bid_amount),
					days: pr.estimated_days,
					note: pr.cover_letter,
					submitted: date(pr.submitted_at),
					status: pr.proposal_status
				};
			})
	};
};

export const actions: Actions = {
	select: () => {
		return { success: true };
	}
};
