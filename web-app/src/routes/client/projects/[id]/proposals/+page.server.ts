import { error, fail } from '@sveltejs/kit';
import { date, money, plural, rating } from '#lib/format.ts';
import { freelancerCard } from '#lib/server/cards.ts';
import { disputeAction, disputeRows } from '#lib/server/disputes.ts';
import { listAssignmentDisputes } from '#lib/server/controllers/disputes.ts';
import {
	approveAssignment,
	assignmentToReview,
	cancelProject,
	getClientProject,
	getProjectAssignment,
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

	const [proposals, reviewAssignment, suggested, a] = await Promise.all([
		listProposals(id),
		assignmentToReview(id, clientId),
		suggestedFreelancers(id),
		getProjectAssignment(id)
	]);
	const disputes = a ? await listAssignmentDisputes(a.assignment_id) : [];

	return {
		id: params.id,
		title: p.title,
		status: p.project_status,
		open: p.project_status === 'Open',
		// requested from a service: waiting for the freelancer, or declined (saved as Withdrawn)
		request:
			p.service_title && p.project_status === 'Open'
				? {
						service: p.service_title as string,
						freelancer: p.service_freelancer as string,
						declined: p.request_status === 'Withdrawn'
					}
				: null,
		reviewAssignment,
		assignment: a && {
			id: a.assignment_id,
			status: a.assignment_status,
			freelancerId: a.freelancer_id,
			freelancer: a.freelancer_name,
			amount: money(a.agreed_amount),
			paid: money(a.agreed_amount - a.outstanding),
			outstanding: money(a.outstanding),
			paidPercent: Math.round(((a.agreed_amount - a.outstanding) / a.agreed_amount) * 100),
			reviewed: a.assignment_status === 'Completed' && !reviewAssignment,
			start: date(a.start_date),
			due: date(a.end_date ?? p.deadline)
		},
		disputes: disputeRows(disputes),
		proposals: proposals.map((pr) => ({
			id: pr.proposal_id,
			freelancerId: pr.freelancer_id,
			freelancer: pr.freelancer_name,
			rating: rating(pr.avg_rating),
			bid: money(pr.bid_amount),
			days: pr.estimated_days,
			note: pr.cover_letter,
			submitted: date(pr.submitted_at),
			status: pr.proposal_status
		})),
		suggested: suggested.map((f) =>
			freelancerCard(
				{ ...f, freelancer_name: f.full_name },
				`${plural(f.skills_matched, 'skill')} matched`
			)
		)
	};
};

const assignmentOf = async (projectId: number) =>
	(await getProjectAssignment(projectId))?.assignment_id;

export const actions: Actions = {
	select: async ({ request, locals }) => {
		const form = await request.formData();
		const hired = await hireProposal(Number(form.get('proposal')), locals.user!.id);
		if (!hired) return fail(400, { message: 'That proposal can no longer be accepted' });
		return { toast: 'Freelancer hired' };
	},
	cancel: async ({ params, locals }) => {
		await cancelProject(Number(params.id), locals.user!.id);
		return { toast: 'Project cancelled' };
	},
	approve: async ({ params, locals }) => {
		const id = await assignmentOf(Number(params.id));
		if (id) await approveAssignment(id, locals.user!.id);
		return { toast: 'Assignment completed' };
	},
	dispute: async (event) => {
		const id = await assignmentOf(Number(event.params.id));
		if (!id) return fail(400, { message: 'Nobody is hired on this project yet' });
		return disputeAction(event, id);
	}
};
