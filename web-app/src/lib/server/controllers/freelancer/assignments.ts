import { query } from '../../db.ts';

// paid = agreed minus what fn_OutstandingAmount says is still owed
const ASSIGNMENTS = `
	SELECT a.assignment_id, pr.title AS project_title,
	       ISNULL(c.organization_name, c.display_name) AS client_name,
	       a.start_date, a.end_date, a.agreed_amount, a.assignment_status,
	       a.agreed_amount - dbo.fn_OutstandingAmount(a.assignment_id) AS paid
	FROM ASSIGNMENT a
	JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
	JOIN PROJECT pr ON pr.project_id = p.project_id
	JOIN CLIENT c   ON c.user_id = pr.client_id
	WHERE p.freelancer_id = @freelancerId`;

export const listAssignments = (freelancerId: number) =>
	query(`${ASSIGNMENTS} ORDER BY a.start_date DESC`, { freelancerId });

export async function getAssignment(assignmentId: number, freelancerId: number) {
	const [row] = await query(`${ASSIGNMENTS} AND a.assignment_id = @assignmentId`, {
		assignmentId,
		freelancerId
	});
	return row;
}

export const listAssignmentPayments = (assignmentId: number) =>
	query(
		`
		SELECT payment_id, amount, transaction_date, payment_status
		FROM PAYMENT
		WHERE assignment_id = @assignmentId
		ORDER BY transaction_date`,
		{ assignmentId }
	);

export async function hasReviewed(assignmentId: number, reviewerId: number) {
	const [row] = await query<{ n: number }>(
		`SELECT COUNT(*) AS n FROM REVIEW WHERE assignment_id = @assignmentId AND reviewer_id = @reviewerId`,
		{ assignmentId, reviewerId }
	);
	return row.n > 0;
}

// trg_Assignment_AfterUpdate then marks the project Completed
export const completeAssignment = (assignmentId: number, freelancerId: number) =>
	query(
		`
		UPDATE a
		SET assignment_status = 'Completed',
		    end_date = ISNULL(a.end_date, CAST(GETDATE() AS DATE))
		FROM ASSIGNMENT a
		JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		WHERE a.assignment_id = @assignmentId
		  AND p.freelancer_id = @freelancerId
		  AND a.assignment_status = 'Active'`,
		{ assignmentId, freelancerId }
	);
