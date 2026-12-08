import { query } from '../../db.ts';

export const listStatuses = () =>
	query<{ project_status: string }>(
		`SELECT DISTINCT project_status FROM PROJECT ORDER BY project_status`
	);

export const listProjects = (status: string) =>
	query(
		`
		SELECT p.project_id, p.title, ISNULL(c.organization_name, c.display_name) AS client_name,
		       p.budget_min, p.budget_max, p.project_status,
		       (SELECT COUNT(*) FROM PROPOSAL pr WHERE pr.project_id = p.project_id) AS proposals
		FROM PROJECT p
		JOIN CLIENT c ON c.user_id = p.client_id
		WHERE @status = '' OR p.project_status = @status
		ORDER BY p.posted_at DESC`,
		{ status }
	);

export const listProposals = (status: string) =>
	query(
		`
		SELECT pp.proposal_id, pr.title AS project_title, u.full_name AS freelancer_name,
		       pp.bid_amount, pp.proposal_status
		FROM PROPOSAL pp
		JOIN PROJECT pr ON pr.project_id = pp.project_id
		JOIN [USER] u   ON u.user_id = pp.freelancer_id
		WHERE @status = '' OR pr.project_status = @status
		ORDER BY pp.submitted_at DESC`,
		{ status }
	);
