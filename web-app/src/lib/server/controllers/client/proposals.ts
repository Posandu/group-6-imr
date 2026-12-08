import { procedure, query } from '../../db.ts';

export async function getClientProject(projectId: number, clientId: number) {
	const [row] = await query(
		`
		SELECT p.project_id, p.title, p.project_status, p.deadline,
		       s.service_title, su.full_name AS service_freelancer,
		       (SELECT TOP 1 x.proposal_status FROM PROPOSAL x
		         WHERE x.project_id = p.project_id AND x.freelancer_id = s.freelancer_id) AS request_status
		FROM PROJECT p
		LEFT JOIN AI_SERVICE s ON s.service_id = p.service_id
		LEFT JOIN [USER] su    ON su.user_id = s.freelancer_id
		WHERE p.project_id = @projectId AND p.client_id = @clientId`,
		{ projectId, clientId }
	);
	return row;
}

export const listProposals = (projectId: number) =>
	query(
		`
		SELECT p.proposal_id, p.freelancer_id, u.full_name AS freelancer_name,
		       dbo.fn_FreelancerAvgRating(p.freelancer_id) AS avg_rating,
		       p.bid_amount, p.estimated_days, p.cover_letter, p.submitted_at, p.proposal_status
		FROM PROPOSAL p
		JOIN [USER] u ON u.user_id = p.freelancer_id
		WHERE p.project_id = @projectId
		ORDER BY p.submitted_at`,
		{ projectId }
	);

export async function assignmentToReview(projectId: number, clientId: number) {
	const [row] = await query<{ assignment_id: number }>(
		`
		SELECT a.assignment_id
		FROM ASSIGNMENT a
		JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		WHERE p.project_id = @projectId
		  AND a.assignment_status = 'Completed'
		  AND NOT EXISTS (SELECT 1 FROM REVIEW r
		                  WHERE r.assignment_id = a.assignment_id AND r.reviewer_id = @clientId)`,
		{ projectId, clientId }
	);
	return row?.assignment_id ?? null;
}

// freelancers whose skills match the project, from sp_FindFreelancersBySkills
export const suggestedFreelancers = (projectId: number) =>
	procedure<{
		freelancer_id: number;
		full_name: string;
		hourly_rate: number | null;
		experience_years: number;
		avg_rating: number | null;
		skills_matched: number;
	}>('sp_FindFreelancersBySkills', { project_id: projectId });

// trg_Assignment_AfterInsert accepts it, rejects the rest, starts the project
export async function hireProposal(proposalId: number, clientId: number) {
	const [row] = await query<{ n: number }>(
		`
		DECLARE @before INT = (SELECT COUNT(*) FROM ASSIGNMENT WHERE proposal_id = @proposalId);

		INSERT INTO ASSIGNMENT (agreed_amount, end_date, proposal_id)
		SELECT p.bid_amount, DATEADD(DAY, p.estimated_days, CAST(GETDATE() AS DATE)), p.proposal_id
		FROM PROPOSAL p
		JOIN PROJECT pr ON pr.project_id = p.project_id
		WHERE p.proposal_id = @proposalId
		  AND pr.client_id = @clientId
		  AND pr.project_status = 'Open'
		  AND p.proposal_status = 'Pending';

		SELECT COUNT(*) - @before AS n FROM ASSIGNMENT WHERE proposal_id = @proposalId;`,
		{ proposalId, clientId }
	);
	return row.n > 0;
}

export async function getProjectAssignment(projectId: number) {
	const [row] = await query(
		`
		SELECT a.assignment_id, a.assignment_status, a.agreed_amount, a.start_date, a.end_date,
		       dbo.fn_OutstandingAmount(a.assignment_id) AS outstanding,
		       p.freelancer_id, u.full_name AS freelancer_name
		FROM ASSIGNMENT a
		JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		JOIN [USER] u   ON u.user_id = p.freelancer_id
		WHERE p.project_id = @projectId`,
		{ projectId }
	);
	return row;
}

// trg_Assignment_AfterUpdate completes the project
export const approveAssignment = (assignmentId: number, clientId: number) =>
	query(
		`
		UPDATE a
		SET assignment_status = 'Completed',
		    end_date = ISNULL(a.end_date, CAST(GETDATE() AS DATE))
		FROM ASSIGNMENT a
		JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr ON pr.project_id = p.project_id
		WHERE a.assignment_id = @assignmentId
		  AND pr.client_id = @clientId
		  AND a.assignment_status = 'Active'`,
		{ assignmentId, clientId }
	);

export const cancelProject = (projectId: number, clientId: number) =>
	query(
		`
		SET XACT_ABORT ON;
		BEGIN TRANSACTION;

		UPDATE PROJECT SET project_status = 'Cancelled'
		WHERE project_id = @projectId AND client_id = @clientId AND project_status = 'Open';

		IF @@ROWCOUNT > 0
			UPDATE PROPOSAL SET proposal_status = 'Rejected'
			WHERE project_id = @projectId AND proposal_status = 'Pending';

		COMMIT TRANSACTION;`,
		{ projectId, clientId }
	);
