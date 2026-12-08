import { fail, type RequestEvent } from '@sveltejs/kit';
import { date } from '#lib/format.ts';
import { listUserDisputes, raiseDispute } from './controllers/disputes.ts';

export async function disputeAction(event: RequestEvent, assignmentId: number) {
	const form = await event.request.formData();
	const reason = String(form.get('reason') ?? '').trim();
	if (!reason) return fail(400, { message: 'Describe the problem' });

	const saved = await raiseDispute(assignmentId, event.locals.user!.id, reason);
	if (!saved) return fail(400, { message: 'There is already an open dispute' });
	return { toast: 'Dispute raised, an admin will look into it' };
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

// rows for the client and freelancer Disputes pages, linked to where the work is managed
export async function userDisputes(userId: number, role: 'client' | 'freelancer') {
	const rows = await listUserDisputes(userId);
	return rows.map((d) => ({
		id: d.dispute_id as number,
		reason: d.reason as string,
		status: d.dispute_status as string,
		project: d.project_title as string,
		href:
			role === 'client'
				? `/client/projects/${d.project_id}/proposals`
				: `/freelancer/assignments/${d.assignment_id}`,
		raisedBy: d.raised_by_name as string,
		handledBy: d.handled_by_name as string | null,
		raised: date(d.created_at),
		resolved: date(d.resolved_at)
	}));
}
