import { query } from '../db.ts';

export async function freelancerSummary(freelancerId: number) {
	const [row] = await query<{
		proposals_submitted: number;
		pending: number;
		active_projects: number;
		completed_projects: number;
		total_earned: number;
		avg_rating: number | null;
	}>(
		`
		SELECT v.proposals_submitted, v.active_projects, v.completed_projects, v.total_earned,
		       v.avg_rating,
		       (SELECT COUNT(*) FROM PROPOSAL p
		         WHERE p.freelancer_id = v.freelancer_id AND p.proposal_status = 'Pending') AS pending
		FROM vw_FreelancerProjectSummary v
		WHERE v.freelancer_id = @freelancerId`,
		{ freelancerId }
	);
	return row;
}

export async function clientSummary(clientId: number) {
	const [row] = await query<{
		projects_posted: number;
		open_projects: number;
		in_progress_projects: number;
		completed_projects: number;
		total_spent: number;
	}>(
		`
		SELECT projects_posted, open_projects, in_progress_projects, completed_projects, total_spent
		FROM vw_ClientProjectSummary
		WHERE client_id = @clientId`,
		{ clientId }
	);
	return row;
}

export async function adminSummary() {
	const [row] = await query<{
		users: number;
		suspended: number;
		open_disputes: number;
		pending_payments: number;
		open_projects: number;
	}>(`
		SELECT
		    (SELECT COUNT(*) FROM [USER])                                        AS users,
		    (SELECT COUNT(*) FROM [USER] WHERE account_status = 'Suspended')     AS suspended,
		    (SELECT COUNT(*) FROM DISPUTE
		      WHERE dispute_status IN ('Open', 'Under Review'))                  AS open_disputes,
		    (SELECT COUNT(*) FROM PAYMENT WHERE payment_status = 'Pending')      AS pending_payments,
		    (SELECT COUNT(*) FROM PROJECT WHERE project_status = 'Open')         AS open_projects`);
	return row;
}
