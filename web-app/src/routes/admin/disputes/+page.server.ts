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

const act =
	(status: 'Under Review' | 'Resolved' | 'Rejected') =>
	async ({ request, locals }: { request: Request; locals: App.Locals }) => {
		const form = await request.formData();
		await setDisputeStatus(Number(form.get('id')), locals.user!.id, status);
		return {
			toast: status === 'Under Review' ? 'Dispute under review' : `Dispute ${status.toLowerCase()}`
		};
	};

export const actions: Actions = {
	review: act('Under Review'),
	resolve: act('Resolved'),
	reject: act('Rejected')
};
