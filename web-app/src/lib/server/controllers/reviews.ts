import { query } from '../db.ts';

// completed assignment the user worked on, plus who they'd be reviewing
export async function getReviewTarget(assignmentId: number, userId: number) {
	const [row] = await query<{ project_title: string; reviewee_name: string; reviewed: number }>(
		`
		SELECT pr.title AS project_title, u.full_name AS reviewee_name,
		       (SELECT COUNT(*) FROM REVIEW r
		         WHERE r.assignment_id = a.assignment_id AND r.reviewer_id = @userId) AS reviewed
		FROM ASSIGNMENT a
		JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr ON pr.project_id = p.project_id
		JOIN [USER] u   ON u.user_id = CASE WHEN p.freelancer_id = @userId THEN pr.client_id ELSE p.freelancer_id END
		WHERE a.assignment_id = @assignmentId
		  AND a.assignment_status = 'Completed'
		  AND @userId IN (p.freelancer_id, pr.client_id)`,
		{ assignmentId, userId }
	);
	return row;
}

export const addReview = (assignmentId: number, userId: number, rating: number, comment: string) =>
	query(
		`
		INSERT INTO REVIEW (rating, comment, assignment_id, reviewer_id, reviewee_id)
		SELECT @rating, NULLIF(@comment, ''), a.assignment_id, @userId,
		       CASE WHEN p.freelancer_id = @userId THEN pr.client_id ELSE p.freelancer_id END
		FROM ASSIGNMENT a
		JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr ON pr.project_id = p.project_id
		WHERE a.assignment_id = @assignmentId
		  AND a.assignment_status = 'Completed'
		  AND @userId IN (p.freelancer_id, pr.client_id)`,
		{ assignmentId, userId, rating, comment }
	);
