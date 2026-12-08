import { query } from '../../db.ts';

export const listFreelancerProposals = (freelancerId: number) =>
	query(
		`
		SELECT p.proposal_id, p.project_id, pr.title AS project_title, p.bid_amount,
		       p.estimated_days, p.submitted_at, p.proposal_status
		FROM PROPOSAL p
		JOIN PROJECT pr ON pr.project_id = p.project_id
		WHERE p.freelancer_id = @freelancerId
		ORDER BY p.submitted_at DESC`,
		{ freelancerId }
	);

// only pending proposals can be withdrawn
export const withdrawProposal = (proposalId: number, freelancerId: number) =>
	query(
		`
		UPDATE PROPOSAL SET proposal_status = 'Withdrawn'
		WHERE proposal_id = @proposalId
		  AND freelancer_id = @freelancerId
		  AND proposal_status = 'Pending'`,
		{ proposalId, freelancerId }
	);
