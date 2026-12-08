import { query } from '../../db.ts';
import { PAGE_SIZE } from '../../paging.ts';

export const listStatuses = () =>
	query<{ project_status: string }>(
		`SELECT DISTINCT project_status FROM PROJECT ORDER BY project_status`
	);

// filtered by status and title/client, 20 per page
export const listProjects = (status: string, search: string, page: number) =>
	query(
		`
		SELECT p.project_id, p.title, ISNULL(c.organization_name, c.display_name) AS client_name,
		       p.budget_min, p.budget_max, p.project_status,
		       (SELECT COUNT(*) FROM PROPOSAL pr WHERE pr.project_id = p.project_id) AS proposals,
		       COUNT(*) OVER () AS total
		FROM PROJECT p
		JOIN CLIENT c ON c.user_id = p.client_id
		WHERE (@status = '' OR p.project_status = @status)
		  AND (@search = '' OR p.title LIKE '%' + @search + '%'
		       OR ISNULL(c.organization_name, c.display_name) LIKE '%' + @search + '%')
		ORDER BY p.posted_at DESC
		OFFSET (@page - 1) * ${PAGE_SIZE} ROWS FETCH NEXT ${PAGE_SIZE} ROWS ONLY`,
		{ status, search, page }
	);

// proposals on the same set of projects
export const listProposals = (status: string, search: string, page: number) =>
	query(
		`
		SELECT pp.proposal_id, pr.title AS project_title, u.full_name AS freelancer_name,
		       pp.bid_amount, pp.proposal_status, COUNT(*) OVER () AS total
		FROM PROPOSAL pp
		JOIN PROJECT pr ON pr.project_id = pp.project_id
		JOIN CLIENT c   ON c.user_id = pr.client_id
		JOIN [USER] u   ON u.user_id = pp.freelancer_id
		WHERE (@status = '' OR pr.project_status = @status)
		  AND (@search = '' OR pr.title LIKE '%' + @search + '%'
		       OR ISNULL(c.organization_name, c.display_name) LIKE '%' + @search + '%')
		ORDER BY pp.submitted_at DESC
		OFFSET (@page - 1) * ${PAGE_SIZE} ROWS FETCH NEXT ${PAGE_SIZE} ROWS ONLY`,
		{ status, search, page }
	);
