import { query } from '../../db.ts';
import { PAGE_SIZE } from '../../paging.ts';

export async function paymentTotals() {
	const [row] = await query<{ fees: number; payments: number; attention: number }>(`
		SELECT ISNULL(SUM(CASE WHEN payment_status = 'Completed' THEN platform_fee END), 0) AS fees,
		       COUNT(*) AS payments,
		       SUM(CASE WHEN payment_status IN ('Pending', 'Failed') THEN 1 ELSE 0 END) AS attention
		FROM PAYMENT`);
	return row;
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
	total: number;
};

// search matches project, client or freelancer, 20 per page
export const listPayments = (search: string, status: string, page: number) =>
	query<PaymentRow>(
		`
		SELECT pay.payment_id, pr.title AS project_title,
		       ISNULL(c.organization_name, c.display_name) AS client_name,
		       u.full_name AS freelancer_name, pay.amount, pay.platform_fee,
		       pay.payment_method, pay.transaction_date, pay.payment_status,
		       COUNT(*) OVER () AS total
		FROM PAYMENT pay
		JOIN ASSIGNMENT a ON a.assignment_id = pay.assignment_id
		JOIN PROPOSAL p   ON p.proposal_id = a.proposal_id
		JOIN PROJECT pr   ON pr.project_id = p.project_id
		JOIN CLIENT c     ON c.user_id = pr.client_id
		JOIN [USER] u     ON u.user_id = p.freelancer_id
		WHERE (@status = '' OR pay.payment_status = @status)
		  AND (@search = '' OR pr.title LIKE '%' + @search + '%'
		       OR ISNULL(c.organization_name, c.display_name) LIKE '%' + @search + '%'
		       OR u.full_name LIKE '%' + @search + '%')
		ORDER BY pay.transaction_date DESC
		OFFSET (@page - 1) * ${PAGE_SIZE} ROWS FETCH NEXT ${PAGE_SIZE} ROWS ONLY`,
		{ search, status, page }
	);

export const setPaymentStatus = (paymentId: number, status: string) =>
	query(`UPDATE PAYMENT SET payment_status = @status WHERE payment_id = @paymentId`, {
		paymentId,
		status
	});
