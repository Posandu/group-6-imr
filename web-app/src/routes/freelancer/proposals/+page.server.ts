import { date, money } from '#lib/format.ts';
import {
	listFreelancerProposals,
	withdrawProposal
} from '#lib/server/controllers/freelancer/proposals.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const proposals = await listFreelancerProposals(locals.user!.id);
	return {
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
	}
};
