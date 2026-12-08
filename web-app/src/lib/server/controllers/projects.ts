import { query } from '../db.ts';

// ORDER BY can't take a parameter, so only these fixed options are allowed
export const projectSorts = {
	newest: 'p.posted_at DESC',
	budget_high: 'p.budget_max DESC',
	budget_low: 'p.budget_min ASC',
	deadline: 'p.deadline ASC',
	proposals: 'proposals DESC'
};
export type ProjectSort = keyof typeof projectSorts;

export const listOpenProjects = (categoryId: number, skill: string, sort: ProjectSort) =>
	query(
		`
		SELECT p.project_id, p.title, LEFT(p.description, 220) AS summary, c.category_name,
		       p.budget_min, p.budget_max, p.deadline, p.posted_at,
		       ISNULL(cl.organization_name, cl.display_name) AS client_name,
		       (SELECT COUNT(*) FROM PROPOSAL pr WHERE pr.project_id = p.project_id) AS proposals,
		       (SELECT STRING_AGG(s.skill_name, '|') FROM PROJECT_SKILL ps
		        JOIN AI_SKILL s ON s.skill_id = ps.skill_id
		        WHERE ps.project_id = p.project_id) AS skills
		FROM PROJECT p
		JOIN AI_CATEGORY c ON c.category_id = p.category_id
		JOIN CLIENT cl     ON cl.user_id = p.client_id
		WHERE p.project_status = 'Open'
		  AND (@categoryId = 0 OR p.category_id = @categoryId)
		  AND (@skill = '' OR EXISTS (
		        SELECT 1 FROM PROJECT_SKILL ps
		        JOIN AI_SKILL s ON s.skill_id = ps.skill_id
		        WHERE ps.project_id = p.project_id AND s.skill_name LIKE '%' + @skill + '%'))
		ORDER BY ${projectSorts[sort]}`,
		{ categoryId, skill }
	);

export async function getProject(projectId: number) {
	const [row] = await query(
		`
		SELECT p.project_id, p.client_id, p.title, p.description, p.project_status, p.budget_min, p.budget_max,
		       p.deadline, p.posted_at, c.category_name,
		       ISNULL(cl.organization_name, cl.display_name) AS client_name,
		       (SELECT COUNT(*) FROM PROPOSAL pr WHERE pr.project_id = p.project_id) AS proposals,
		       s.service_id, s.service_title, s.freelancer_id AS service_freelancer_id,
		       su.full_name AS service_freelancer_name
		FROM PROJECT p
		JOIN AI_CATEGORY c    ON c.category_id = p.category_id
		JOIN CLIENT cl        ON cl.user_id = p.client_id
		LEFT JOIN AI_SERVICE s ON s.service_id = p.service_id
		LEFT JOIN [USER] su    ON su.user_id = s.freelancer_id
		WHERE p.project_id = @projectId`,
		{ projectId }
	);
	return row;
}

export const listProjectSkills = (projectId: number) =>
	query<{ skill_name: string; required_level: string; is_mandatory: boolean }>(
		`
		SELECT s.skill_name, ps.required_level, ps.is_mandatory
		FROM PROJECT_SKILL ps
		JOIN AI_SKILL s ON s.skill_id = ps.skill_id
		WHERE ps.project_id = @projectId
		ORDER BY ps.is_mandatory DESC, s.skill_name`,
		{ projectId }
	);

export async function hasApplied(projectId: number, freelancerId: number) {
	const [row] = await query<{ n: number }>(
		`SELECT COUNT(*) AS n FROM PROPOSAL WHERE project_id = @projectId AND freelancer_id = @freelancerId`,
		{ projectId, freelancerId }
	);
	return row.n > 0;
}

// UQ_PROPOSAL_project_freelancer stops duplicates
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
		WHERE project_id = @projectId AND project_status = 'Open'
		  AND @bid BETWEEN budget_min AND budget_max`,
		{ projectId, freelancerId, bid, days, coverLetter }
	);
