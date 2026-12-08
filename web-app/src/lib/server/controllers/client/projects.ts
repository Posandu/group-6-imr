import { procedure, query } from '../../db.ts';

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

export const listSkills = () =>
	query<{ skill_id: number; skill_name: string; category_name: string }>(`
		SELECT s.skill_id, s.skill_name, c.category_name
		FROM AI_SKILL s
		JOIN AI_CATEGORY c ON c.category_id = s.category_id
		ORDER BY c.category_name, s.skill_name`);

// sp_RegisterProject adds the project and its skills in one transaction
export async function registerProject(p: {
	clientId: number;
	categoryId: number;
	title: string;
	description: string;
	budgetMin: number;
	budgetMax: number;
	deadline: string;
	skills: { id: number; level: string; mandatory: boolean }[];
	serviceId: number | null;
}) {
	const [row] = await procedure<{ project_id: number }>('sp_RegisterProject', {
		client_id: p.clientId,
		category_id: p.categoryId,
		title: p.title,
		description: p.description,
		budget_min: p.budgetMin,
		budget_max: p.budgetMax,
		deadline: p.deadline,
		skill_ids: p.skills.map((s) => `${s.id}:${s.level}`).join(','),
		service_id: p.serviceId
	});

	const optional = p.skills.filter((s) => !s.mandatory).map((s) => s.id);
	if (optional.length)
		await query(
			`UPDATE PROJECT_SKILL SET is_mandatory = 0
			 WHERE project_id = @projectId
			   AND skill_id IN (SELECT CAST(value AS INT) FROM STRING_SPLIT(@ids, ','))`,
			{ projectId: row.project_id, ids: optional.join(',') }
		);
	return row.project_id;
}
