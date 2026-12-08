import { query } from '../db.ts';

// public profile, totals come from vw_FreelancerProjectSummary
export async function getPublicFreelancer(freelancerId: number) {
	const [row] = await query(
		`
		SELECT v.freelancer_id, v.freelancer_name, v.hourly_rate, v.completed_projects,
		       v.active_projects, v.avg_rating, f.bio, f.experience_years, u.created_at,
		       (SELECT COUNT(*) FROM REVIEW r WHERE r.reviewee_id = v.freelancer_id) AS review_count
		FROM vw_FreelancerProjectSummary v
		JOIN FREELANCER f ON f.user_id = v.freelancer_id
		JOIN [USER] u     ON u.user_id = v.freelancer_id
		WHERE v.freelancer_id = @freelancerId AND u.account_status = 'Active'`,
		{ freelancerId }
	);
	return row;
}

export const listReviewsFor = (userId: number) =>
	query(
		`
		SELECT r.review_id, r.rating, r.comment, r.review_date, u.full_name AS reviewer_name,
		       pr.title AS project_title
		FROM REVIEW r
		JOIN [USER] u     ON u.user_id = r.reviewer_id
		JOIN ASSIGNMENT a ON a.assignment_id = r.assignment_id
		JOIN PROPOSAL p   ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr   ON pr.project_id = p.project_id
		WHERE r.reviewee_id = @userId
		ORDER BY r.review_date DESC`,
		{ userId }
	);
