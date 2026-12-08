import { query } from '../../db.ts';
import { PAGE_SIZE } from '../../paging.ts';

export const listUsers = (role: string, search: string, page: number) =>
	query(
		`
		SELECT *, COUNT(*) OVER () AS total FROM (
		    SELECT u.user_id, u.full_name, u.email, u.account_status, u.created_at, a.department, a.access_level,
		           CASE u.user_type
		               WHEN 'Freelancer' THEN 'freelancer'
		               WHEN 'Client'     THEN 'client'
		               WHEN 'Admin'      THEN CASE WHEN a.access_level = 'Manager' THEN 'manager' ELSE 'admin' END
		           END AS role
		    FROM [USER] u
		    LEFT JOIN ADMIN_STAFF a ON a.user_id = u.user_id
		) users
		WHERE (@role = '' OR role = @role OR (@role = 'staff' AND role IN ('admin', 'manager')))
		  AND (@search = '' OR full_name LIKE '%' + @search + '%' OR email LIKE '%' + @search + '%')
		ORDER BY user_id
		OFFSET (@page - 1) * ${PAGE_SIZE} ROWS FETCH NEXT ${PAGE_SIZE} ROWS ONLY`,
		{ role, search, page }
	);

export const setUserStatus = (userId: number, status: 'Active' | 'Suspended') =>
	query(`UPDATE [USER] SET account_status = @status WHERE user_id = @userId`, { userId, status });

// fails with 547 if the user has any activity
export const deleteUser = (userId: number) =>
	query(`DELETE FROM [USER] WHERE user_id = @userId`, { userId });
