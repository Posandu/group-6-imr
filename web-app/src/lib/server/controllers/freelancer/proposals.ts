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

export const withdrawProposal = (proposalId: number, freelancerId: number) =>
	query(
		`
		UPDATE PROPOSAL SET proposal_status = 'Withdrawn'
		WHERE proposal_id = @proposalId
		  AND freelancer_id = @freelancerId
		  AND proposal_status = 'Pending'`,
		{ proposalId, freelancerId }
	);

export const listServiceRequests = (freelancerId: number) =>
	query(
		`
		SELECT p.project_id, p.title, p.deadline, p.posted_at, s.service_title, s.base_price,
		       s.delivery_days, ISNULL(cl.organization_name, cl.display_name) AS client_name
		FROM PROJECT p
		JOIN AI_SERVICE s ON s.service_id = p.service_id
		JOIN CLIENT cl    ON cl.user_id = p.client_id
		WHERE s.freelancer_id = @freelancerId
		  AND p.project_status = 'Open'
		  AND NOT EXISTS (SELECT 1 FROM PROPOSAL x
		                  WHERE x.project_id = p.project_id AND x.freelancer_id = @freelancerId)
		ORDER BY p.posted_at DESC`,
		{ freelancerId }
	);


export async function answerServiceRequest(
	projectId: number,
	freelancerId: number,
	accept: boolean
) {
	const [row] = await query<{ n: number }>(
		`
		SET XACT_ABORT ON;
		BEGIN TRANSACTION;

		INSERT INTO PROPOSAL (cover_letter, bid_amount, estimated_days, proposal_status, project_id, freelancer_id)
		SELECT CONCAT(CASE WHEN @accept = 1 THEN N'Accepted' ELSE N'Declined' END,
		              N' the request for ', s.service_title),
		       s.base_price, s.delivery_days,
		       CASE WHEN @accept = 1 THEN 'Pending' ELSE 'Withdrawn' END,
		       p.project_id, @freelancerId
		FROM PROJECT p
		JOIN AI_SERVICE s ON s.service_id = p.service_id
		WHERE p.project_id = @projectId
		  AND p.project_status = 'Open'
		  AND s.freelancer_id = @freelancerId
		  AND NOT EXISTS (SELECT 1 FROM PROPOSAL x
		                  WHERE x.project_id = p.project_id AND x.freelancer_id = @freelancerId);

		DECLARE @n INT = @@ROWCOUNT, @proposalId INT = SCOPE_IDENTITY();

		IF @n = 1 AND @accept = 1
			INSERT INTO ASSIGNMENT (agreed_amount, end_date, proposal_id)
			SELECT bid_amount, DATEADD(DAY, estimated_days, CAST(GETDATE() AS DATE)), proposal_id
			FROM PROPOSAL WHERE proposal_id = @proposalId;

		COMMIT TRANSACTION;

		SELECT @n AS n;`,
		{ projectId, freelancerId, accept }
	);
	return row.n === 1;
}
