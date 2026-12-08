import { error, fail } from '@sveltejs/kit';
import { date, money, rating } from '#lib/format.ts';
import {
	assignmentToReview,
	getClientProject,
	hireProposal,
	listProposals,
	suggestedFreelancers
} from '#lib/server/controllers/client/proposals.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const id = Number(params.id);
	const clientId = locals.user!.id;
	const p = await getClientProject(id, clientId);
	if (!p) error(404, 'Project not found');

	const [proposals, reviewAssignment, suggested] = await Promise.all([
		listProposals(id),
		assignmentToReview(id, clientId),
		suggestedFreelancers(id)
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
		})),
		suggested: suggested.map((f) => ({
			id: f.freelancer_id,
			name: f.full_name,
			rate: f.hourly_rate == null ? '–' : money(f.hourly_rate) + '/h',
			experience: f.experience_years,
			rating: rating(f.avg_rating),
			matched: f.skills_matched
		}))
	};
};

export const actions: Actions = {
	select: async ({ request, locals }) => {
		const form = await request.formData();
		const hired = await hireProposal(Number(form.get('proposal')), locals.user!.id);
		if (!hired) return fail(400, { message: 'That proposal can no longer be accepted' });
		return { success: true };
	}
};
