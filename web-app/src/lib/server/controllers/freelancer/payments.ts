import { query } from '../../db.ts';

export const listFreelancerPayments = (freelancerId: number) =>
	query(
		`
		SELECT pay.payment_id, pr.title AS project_title, pay.amount, pay.platform_fee,
		       pay.amount - pay.platform_fee AS net_amount, pay.transaction_date, pay.payment_status
		FROM PAYMENT pay
		JOIN ASSIGNMENT a ON a.assignment_id = pay.assignment_id
		JOIN PROPOSAL p   ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr   ON pr.project_id = p.project_id
		WHERE p.freelancer_id = @freelancerId
		ORDER BY pay.transaction_date DESC`,
		{ freelancerId }
	);
