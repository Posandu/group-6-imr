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

// one open dispute per assignment at a time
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

export const listUserDisputes = (userId: number) =>
	query(
		`
		SELECT d.dispute_id, d.reason, d.dispute_status, d.created_at, d.resolved_at,
		       d.assignment_id, pr.project_id, pr.title AS project_title,
		       ru.full_name AS raised_by_name, hu.full_name AS handled_by_name
		FROM DISPUTE d
		JOIN ASSIGNMENT a  ON a.assignment_id = d.assignment_id
		JOIN PROPOSAL p    ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr    ON pr.project_id = p.project_id
		JOIN [USER] ru     ON ru.user_id = d.raised_by
		LEFT JOIN [USER] hu ON hu.user_id = d.handled_by
		WHERE @userId IN (p.freelancer_id, pr.client_id)
		ORDER BY CASE WHEN d.dispute_status IN ('Open', 'Under Review') THEN 0 ELSE 1 END,
		         d.created_at DESC`,
		{ userId }
	);
