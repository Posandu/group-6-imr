import { date, money } from '#lib/format.ts';
import { fail } from '@sveltejs/kit';
import {
	answerServiceRequest,
	listFreelancerProposals,
	listServiceRequests,
	withdrawProposal
} from '#lib/server/controllers/freelancer/proposals.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const [proposals, requests] = await Promise.all([
		listFreelancerProposals(locals.user!.id),
		listServiceRequests(locals.user!.id)
	]);
	return {
		requests: requests.map((r) => ({
			projectId: r.project_id,
			project: r.title,
			client: r.client_name,
			service: r.service_title,
			price: money(r.base_price),
			days: r.delivery_days,
			deadline: date(r.deadline)
		})),
		proposals: proposals.map((p) => ({
			id: p.proposal_id,
			projectId: p.project_id,
			project: p.project_title,
			bid: money(p.bid_amount),
			days: p.estimated_days,
			submitted: date(p.submitted_at),
			status: p.proposal_status
		}))
	};
};

export const actions: Actions = {
	withdraw: async ({ request, locals }) => {
		const form = await request.formData();
		await withdrawProposal(Number(form.get('id')), locals.user!.id);
		return { toast: 'Proposal withdrawn' };
	},
	answer: async ({ request, locals }) => {
		const form = await request.formData();
		const accept = form.get('answer') === 'accept';
		const done = await answerServiceRequest(Number(form.get('project')), locals.user!.id, accept);
		if (!done) return fail(400, { message: 'This request is no longer open' });
		return {
			toast: accept ? 'Request accepted, the work is now in Assignments' : 'Request declined'
		};
	}
};
