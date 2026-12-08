import { query } from '../db.ts';

export async function homeStats() {
	const [row] = await query<{
		open_projects: number;
		freelancers: number;
		completed: number;
		paid_out: number;
	}>(`
		SELECT
		    (SELECT COUNT(*) FROM PROJECT WHERE project_status = 'Open')      AS open_projects,
		    (SELECT COUNT(*) FROM FREELANCER)                                 AS freelancers,
		    (SELECT COUNT(*) FROM PROJECT WHERE project_status = 'Completed') AS completed,
		    (SELECT ISNULL(SUM(amount - platform_fee), 0) FROM PAYMENT
		      WHERE payment_status = 'Completed')                            AS paid_out`);
	return row;
}

export const categoriesWithOpenProjects = () =>
	query<{ category_id: number; category_name: string; description: string | null; open: number }>(`
		SELECT c.category_id, c.category_name, c.description,
		       (SELECT COUNT(*) FROM PROJECT p
		         WHERE p.category_id = c.category_id AND p.project_status = 'Open') AS [open]
		FROM AI_CATEGORY c
		ORDER BY [open] DESC, c.category_name`);

export const featuredFreelancers = () =>
	query(`
		SELECT TOP 4 v.freelancer_id, v.freelancer_name, v.hourly_rate, v.avg_rating,
		       v.completed_projects, f.bio
		FROM vw_FreelancerProjectSummary v
		JOIN FREELANCER f ON f.user_id = v.freelancer_id
		JOIN [USER] u     ON u.user_id = v.freelancer_id
		WHERE u.account_status = 'Active' AND v.avg_rating IS NOT NULL
		ORDER BY v.avg_rating DESC, v.completed_projects DESC`);

export const latestProjects = () =>
	query(`
		SELECT TOP 4 p.project_id, p.title, p.budget_min, p.budget_max, p.deadline, c.category_name
		FROM PROJECT p
		JOIN AI_CATEGORY c ON c.category_id = p.category_id
		WHERE p.project_status = 'Open'
		ORDER BY p.posted_at DESC`);
