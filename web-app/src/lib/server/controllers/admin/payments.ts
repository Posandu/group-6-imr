import { query } from '../../db.ts';

export async function totalFees() {
	const [row] = await query<{ fees: number }>(`
		SELECT ISNULL(SUM(platform_fee), 0) AS fees
		FROM PAYMENT
		WHERE payment_status = 'Completed'`);
	return row.fees;
}

type PaymentRow = {
	payment_id: number;
	project_title: string;
	client_name: string;
	freelancer_name: string;
	amount: number;
	platform_fee: number;
	payment_method: string;
	transaction_date: Date;
	payment_status: string;
};

export const listPayments = () =>
	query<PaymentRow>(`
		SELECT pay.payment_id, pr.title AS project_title,
		       ISNULL(c.organization_name, c.display_name) AS client_name,
		       u.full_name AS freelancer_name, pay.amount, pay.platform_fee,
		       pay.payment_method, pay.transaction_date, pay.payment_status
		FROM PAYMENT pay
		JOIN ASSIGNMENT a ON a.assignment_id = pay.assignment_id
		JOIN PROPOSAL p   ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr   ON pr.project_id = p.project_id
		JOIN CLIENT c     ON c.user_id = pr.client_id
		JOIN [USER] u     ON u.user_id = p.freelancer_id
		ORDER BY pay.transaction_date DESC`);

export const setPaymentStatus = (paymentId: number, status: string) =>
	query(`UPDATE PAYMENT SET payment_status = @status WHERE payment_id = @paymentId`, {
		paymentId,
		status
	});
