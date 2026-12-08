import { disputeActions } from '#lib/constants.ts';
import { fail } from '@sveltejs/kit';
import { date } from '#lib/format.ts';
import { listDisputes, setDisputeStatus } from '#lib/server/controllers/admin/disputes.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const disputes = await listDisputes();
	return {
		disputes: disputes.map((x) => ({
			id: x.dispute_id,
			raisedBy: x.raised_by_name,
			against: x.against_name,
			project: x.project_title,
			reason: x.reason,
			handledBy: x.handled_by_name,
			opened: date(x.created_at),
			resolved: date(x.resolved_at),
			status: x.dispute_status
		}))
	};
};

export const actions: Actions = {
	setStatus: async ({ request, locals }) => {
		const form = await request.formData();
		const status = String(form.get('status'));
		if (!disputeActions.includes(status)) return fail(400);
		await setDisputeStatus(Number(form.get('id')), locals.user!.id, status);
		return { toast: `Dispute marked ${status.toLowerCase()}` };
	}
};
