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
