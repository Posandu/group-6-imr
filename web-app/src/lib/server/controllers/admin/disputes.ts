import { query } from '../../db.ts';

// "against" is whichever side of the assignment didn't raise it
export const listDisputes = () =>
	query(`
		SELECT d.dispute_id, rb.full_name AS raised_by_name,
		       CASE WHEN d.raised_by = p.freelancer_id THEN cu.full_name ELSE fu.full_name END AS against_name,
		       pr.title AS project_title, d.reason, hb.full_name AS handled_by_name,
		       d.created_at, d.resolved_at, d.dispute_status
		FROM DISPUTE d
		JOIN ASSIGNMENT a    ON a.assignment_id = d.assignment_id
		JOIN PROPOSAL p      ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr      ON pr.project_id = p.project_id
		JOIN [USER] rb       ON rb.user_id = d.raised_by
		JOIN [USER] fu       ON fu.user_id = p.freelancer_id
		JOIN [USER] cu       ON cu.user_id = pr.client_id
		LEFT JOIN [USER] hb  ON hb.user_id = d.handled_by
		ORDER BY d.created_at DESC`);

// moving to Resolved or Rejected makes trg_DisputeResolved fill in resolved_at.
// the admin who acts on it becomes the handler if nobody was assigned
export const setDisputeStatus = (
	disputeId: number,
	staffId: number,
	status: 'Under Review' | 'Resolved' | 'Rejected'
) =>
	query(
		`
		UPDATE DISPUTE
		SET dispute_status = @status, handled_by = ISNULL(handled_by, @staffId)
		WHERE dispute_id = @disputeId AND dispute_status IN ('Open', 'Under Review')`,
		{ disputeId, staffId, status }
	);
