import { query } from '../../db.ts';

export const listClientProjects = (clientId: number) =>
	query(
		`
		SELECT p.project_id, p.title, p.budget_min, p.budget_max, p.deadline, p.project_status,
		       (SELECT COUNT(*) FROM PROPOSAL pr WHERE pr.project_id = p.project_id) AS proposals
		FROM PROJECT p
		WHERE p.client_id = @clientId
		ORDER BY p.posted_at DESC`,
		{ clientId }
	);
