import { query } from '../../db.ts';

export async function getClientProject(projectId: number, clientId: number) {
	const [row] = await query(
		`
		SELECT project_id, title, project_status
		FROM PROJECT
		WHERE project_id = @projectId AND client_id = @clientId`,
		{ projectId, clientId }
	);
	return row;
}

export const listProposals = (projectId: number) =>
	query(
		`
		SELECT p.proposal_id, u.full_name AS freelancer_name,
		       dbo.fn_FreelancerAvgRating(p.freelancer_id) AS avg_rating,
		       p.bid_amount, p.estimated_days, p.cover_letter, p.submitted_at, p.proposal_status
		FROM PROPOSAL p
		JOIN [USER] u ON u.user_id = p.freelancer_id
		WHERE p.project_id = @projectId
		ORDER BY p.submitted_at`,
		{ projectId }
	);

// completed assignment on this project the client hasn't reviewed yet
export async function assignmentToReview(projectId: number, clientId: number) {
	const [row] = await query<{ assignment_id: number }>(
		`
		SELECT a.assignment_id
		FROM ASSIGNMENT a
		JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		WHERE p.project_id = @projectId
		  AND a.assignment_status = 'Completed'
		  AND NOT EXISTS (SELECT 1 FROM REVIEW r
		                  WHERE r.assignment_id = a.assignment_id AND r.reviewer_id = @clientId)`,
		{ projectId, clientId }
	);
	return row?.assignment_id ?? null;
}
