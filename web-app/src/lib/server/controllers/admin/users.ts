import { query } from '../../db.ts';

export const listUsers = (role: string) =>
	query(
		`
		SELECT * FROM (
		    SELECT u.user_id, u.full_name, u.email, u.account_status, u.created_at,
		           CASE u.user_type
		               WHEN 'Freelancer' THEN 'freelancer'
		               WHEN 'Client'     THEN 'client'
		               WHEN 'Admin'      THEN CASE WHEN a.access_level = 'Manager' THEN 'manager' ELSE 'admin' END
		           END AS role
		    FROM [USER] u
		    LEFT JOIN ADMIN_STAFF a ON a.user_id = u.user_id
		) users
		WHERE @role = '' OR role = @role
		ORDER BY user_id`,
		{ role }
	);

export const setUserStatus = (userId: number, status: 'Active' | 'Suspended') =>
	query(`UPDATE [USER] SET account_status = @status WHERE user_id = @userId`, { userId, status });

// subtype rows go with it (ON DELETE CASCADE). Fails with error 547 if the
// user already has projects, proposals, payments etc.
export const deleteUser = (userId: number) =>
	query(`DELETE FROM [USER] WHERE user_id = @userId`, { userId });
