import { error } from '@sveltejs/kit';
import { date, money, rating } from '#lib/format.ts';
import {
	assignmentToReview,
	getClientProject,
	listProposals
} from '#lib/server/controllers/client/proposals.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const id = Number(params.id);
	const clientId = locals.user!.id;
	const p = await getClientProject(id, clientId);
	if (!p) error(404, 'Project not found');

	const [proposals, reviewAssignment] = await Promise.all([
		listProposals(id),
		assignmentToReview(id, clientId)
	]);

	return {
		id: params.id,
		title: p.title,
		open: p.project_status === 'Open',
		reviewAssignment,
		proposals: proposals.map((pr) => ({
			id: pr.proposal_id,
			freelancer: pr.freelancer_name,
			rating: rating(pr.avg_rating),
			bid: money(pr.bid_amount),
			days: pr.estimated_days,
			note: pr.cover_letter,
			submitted: date(pr.submitted_at),
			status: pr.proposal_status
		}))
	};
};

export const actions: Actions = {
	select: () => {
		return { success: true };
	}
};
