import { fail, type RequestEvent } from '@sveltejs/kit';
import { raiseDispute } from './controllers/disputes.ts';

export async function disputeAction(event: RequestEvent, assignmentId: number) {
	const form = await event.request.formData();
	const reason = String(form.get('reason') ?? '').trim();
	if (!reason) return fail(400, { disputeMessage: 'Describe the problem' });

	const saved = await raiseDispute(assignmentId, event.locals.user!.id, reason);
	if (!saved) return fail(400, { disputeMessage: 'There is already an open dispute' });
	return { disputeSent: true };
}

export const disputeRows = (
	rows: { dispute_id: number; reason: string; dispute_status: string; raised_by_name: string }[]
) =>
	rows.map((d) => ({
		id: d.dispute_id,
		reason: d.reason,
		status: d.dispute_status,
		raisedBy: d.raised_by_name
	}));
