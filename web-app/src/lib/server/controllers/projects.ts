import { query } from '../db.ts';

// public list of open projects, filtered by category and skill name
export const listOpenProjects = (categoryId: number, skill: string) =>
	query(
		`
		SELECT p.project_id, p.title, c.category_name, p.budget_min, p.budget_max, p.deadline
		FROM PROJECT p
		JOIN AI_CATEGORY c ON c.category_id = p.category_id
		WHERE p.project_status = 'Open'
		  AND (@categoryId = 0 OR p.category_id = @categoryId)
		  AND (@skill = '' OR EXISTS (
		        SELECT 1 FROM PROJECT_SKILL ps
		        JOIN AI_SKILL s ON s.skill_id = ps.skill_id
		        WHERE ps.project_id = p.project_id AND s.skill_name LIKE '%' + @skill + '%'))
		ORDER BY p.posted_at DESC`,
		{ categoryId, skill }
	);

export async function getProject(projectId: number) {
	const [row] = await query(
		`
		SELECT p.project_id, p.title, p.description, p.project_status, p.budget_min, p.budget_max,
		       p.deadline, p.posted_at, c.category_name,
		       ISNULL(cl.organization_name, cl.display_name) AS client_name
		FROM PROJECT p
		JOIN AI_CATEGORY c ON c.category_id = p.category_id
		JOIN CLIENT cl     ON cl.user_id = p.client_id
		WHERE p.project_id = @projectId`,
		{ projectId }
	);
	return row;
}

export const listProjectSkills = (projectId: number) =>
	query<{ skill_name: string }>(
		`
		SELECT s.skill_name
		FROM PROJECT_SKILL ps
		JOIN AI_SKILL s ON s.skill_id = ps.skill_id
		WHERE ps.project_id = @projectId
		ORDER BY s.skill_name`,
		{ projectId }
	);

export async function hasApplied(projectId: number, freelancerId: number) {
	const [row] = await query<{ n: number }>(
		`SELECT COUNT(*) AS n FROM PROPOSAL WHERE project_id = @projectId AND freelancer_id = @freelancerId`,
		{ projectId, freelancerId }
	);
	return row.n > 0;
}

// only open projects take proposals, UQ_PROPOSAL_project_freelancer stops duplicates
export const submitProposal = (
	projectId: number,
	freelancerId: number,
	bid: number,
	days: number,
	coverLetter: string
) =>
	query(
		`
		INSERT INTO PROPOSAL (cover_letter, bid_amount, estimated_days, project_id, freelancer_id)
		SELECT @coverLetter, @bid, @days, project_id, @freelancerId
		FROM PROJECT
		WHERE project_id = @projectId AND project_status = 'Open'`,
		{ projectId, freelancerId, bid, days, coverLetter }
	);
