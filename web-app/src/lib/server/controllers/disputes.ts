import { query } from '../db.ts';

export const listAssignmentDisputes = (assignmentId: number) =>
	query<{ dispute_id: number; reason: string; dispute_status: string; raised_by_name: string }>(
		`
		SELECT d.dispute_id, d.reason, d.dispute_status, u.full_name AS raised_by_name
		FROM DISPUTE d
		JOIN [USER] u ON u.user_id = d.raised_by
		WHERE d.assignment_id = @assignmentId
		ORDER BY d.created_at DESC`,
		{ assignmentId }
	);

// only the client or freelancer on the assignment can raise one,
// and not while another dispute on it is still open
export async function raiseDispute(assignmentId: number, userId: number, reason: string) {
	const [row] = await query<{ saved: number }>(
		`
		DECLARE @before INT = (SELECT COUNT(*) FROM DISPUTE WHERE assignment_id = @assignmentId);

		INSERT INTO DISPUTE (reason, assignment_id, raised_by)
		SELECT @reason, a.assignment_id, @userId
		FROM ASSIGNMENT a
		JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr ON pr.project_id = p.project_id
		WHERE a.assignment_id = @assignmentId
		  AND @userId IN (p.freelancer_id, pr.client_id)
		  AND NOT EXISTS (SELECT 1 FROM DISPUTE d
		                  WHERE d.assignment_id = a.assignment_id
		                    AND d.dispute_status IN ('Open', 'Under Review'));

		SELECT CASE WHEN COUNT(*) > @before THEN 1 ELSE 0 END AS saved
		FROM DISPUTE WHERE assignment_id = @assignmentId;`,
		{ assignmentId, userId, reason }
	);
	return row.saved === 1;
}
