import { procedure, query } from '../../db.ts';

export async function platformStats() {
	const [row] = await query(`
		SELECT
		    (SELECT COUNT(*) FROM PROJECT)                                        AS projects,
		    (SELECT COUNT(*) FROM PROJECT WHERE project_status = 'Open')          AS open_projects,
		    (SELECT ISNULL(SUM(platform_fee), 0) FROM PAYMENT
		      WHERE payment_status = 'Completed')                                 AS revenue,
		    (SELECT COUNT(*) FROM PAYMENT WHERE payment_status = 'Completed')     AS payments,
		    (SELECT COUNT(*) FROM FREELANCER)                                     AS freelancers,
		    (SELECT COUNT(DISTINCT p.freelancer_id) FROM ASSIGNMENT a
		       JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		      WHERE a.assignment_status = 'Active')                               AS active_freelancers,
		    (SELECT COUNT(*) FROM CLIENT)                                         AS clients,
		    (SELECT COUNT(DISTINCT country) FROM CLIENT)                          AS countries,
		    (SELECT MAX(transaction_date) FROM PAYMENT
		      WHERE payment_status = 'Completed')                                 AS last_payment`);
	return row;
}

// sp_RevenueReport gives one row per month per category
export const revenueReport = (start: Date, end: Date) =>
	procedure<{ year: number; month: number; platform_revenue: number }>('sp_RevenueReport', {
		start_date: start,
		end_date: end
	});

export const projectsPerMonth = (start: Date, end: Date) =>
	query<{ year: number; month: number; n: number }>(
		`
		SELECT YEAR(posted_at) AS year, MONTH(posted_at) AS month, COUNT(*) AS n
		FROM PROJECT
		WHERE posted_at >= @start AND posted_at < DATEADD(day, 1, @end)
		GROUP BY YEAR(posted_at), MONTH(posted_at)`,
		{ start, end }
	);

export const projectsByStatus = () =>
	query<{ label: string; n: number }>(`
		SELECT project_status AS label, COUNT(*) AS n
		FROM PROJECT
		GROUP BY project_status
		ORDER BY n DESC`);

export const projectsByCategory = () =>
	query<{ label: string; n: number }>(`
		SELECT c.category_name AS label, COUNT(*) AS n
		FROM PROJECT p
		JOIN AI_CATEGORY c ON c.category_id = p.category_id
		GROUP BY c.category_name
		ORDER BY n DESC`);

export const topFreelancers = () =>
	query<{ label: string; n: number; avg_rating: number | null }>(`
		SELECT TOP 5 freelancer_name AS label, total_earned AS n, avg_rating
		FROM vw_FreelancerProjectSummary
		WHERE total_earned > 0
		ORDER BY total_earned DESC`);

export const topClients = () =>
	query<{ label: string; n: number }>(`
		SELECT TOP 5 ISNULL(organization_name, display_name) AS label, total_spent AS n
		FROM vw_ClientProjectSummary
		WHERE total_spent > 0
		ORDER BY total_spent DESC`);

export const serviceReport = () =>
	query(`
		SELECT service_id, service_title, category_name, freelancer_name, base_price,
		       projects_ordered, projects_completed, total_revenue, platform_revenue
		FROM vw_AIServiceReport
		WHERE is_active = 1
		ORDER BY total_revenue DESC, projects_ordered DESC`);
