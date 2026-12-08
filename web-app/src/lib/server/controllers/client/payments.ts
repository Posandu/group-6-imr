import { query } from '../../db.ts';

// uses vw_ProjectPaymentSummary for the paid / outstanding totals
export const listClientAssignments = (clientId: number) =>
	query<{
		assignment_id: number;
		project_title: string;
		freelancer_name: string;
		outstanding_amount: number;
	}>(
		`
		SELECT v.assignment_id, v.project_title, v.freelancer_name, v.outstanding_amount
		FROM vw_ProjectPaymentSummary v
		JOIN PROJECT p ON p.project_id = v.project_id
		WHERE p.client_id = @clientId`,
		{ clientId }
	);

export const listClientPayments = (clientId: number) =>
	query(
		`
		SELECT pay.payment_id, v.project_title, v.freelancer_name, pay.amount, pay.payment_method,
		       pay.transaction_date, pay.payment_status, v.outstanding_amount
		FROM PAYMENT pay
		JOIN vw_ProjectPaymentSummary v ON v.assignment_id = pay.assignment_id
		JOIN PROJECT p ON p.project_id = v.project_id
		WHERE p.client_id = @clientId
		ORDER BY pay.transaction_date DESC`,
		{ clientId }
	);

// trg_Payment_InsteadOfInsert adds the 10% fee (fn_PlatformFee) or skips the
// payment if it's more than what's owed. trg_CompleteAssignment completes the
// assignment once it's fully paid, then trg_Assignment_AfterUpdate completes the
// project. Returns false if the payment was skipped.
export async function makePayment(
	assignmentId: number,
	clientId: number,
	amount: number,
	method: string
) {
	const [row] = await query<{ saved: number }>(
		`
		DECLARE @before INT = (SELECT COUNT(*) FROM PAYMENT WHERE assignment_id = @assignmentId);

		INSERT INTO PAYMENT (amount, payment_method, payment_status, assignment_id)
		SELECT @amount, @method, 'Completed', a.assignment_id
		FROM ASSIGNMENT a
		JOIN PROPOSAL p ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr ON pr.project_id = p.project_id
		WHERE a.assignment_id = @assignmentId AND pr.client_id = @clientId;

		SELECT CASE WHEN COUNT(*) > @before THEN 1 ELSE 0 END AS saved
		FROM PAYMENT WHERE assignment_id = @assignmentId;`,
		{ assignmentId, clientId, amount, method }
	);
	return row.saved === 1;
}
