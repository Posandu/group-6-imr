import { query } from '../db.ts';
import type { Role } from '#lib/roles.ts';

type Account = { id: number; name: string; email: string; password_hash: string; role: Role };

// app role comes from user_type, admins with Manager access are managers
const ACCOUNTS = `
	SELECT u.user_id AS id, u.full_name AS name, u.email, u.password_hash,
	       CASE u.user_type
	           WHEN 'Freelancer' THEN 'freelancer'
	           WHEN 'Client'     THEN 'client'
	           WHEN 'Admin'      THEN CASE WHEN a.access_level = 'Manager' THEN 'manager' ELSE 'admin' END
	       END AS role
	FROM [USER] u
	LEFT JOIN ADMIN_STAFF a ON a.user_id = u.user_id
	WHERE u.account_status = 'Active'`;

export const listAccounts = () => query<Account>(`${ACCOUNTS} ORDER BY u.user_type, u.user_id`);

export async function findAccount(email: string) {
	const [row] = await query<Account>(`${ACCOUNTS} AND u.email = @email`, { email });
	return row;
}

export async function registerUser(name: string, email: string, passwordHash: string, role: Role) {
	const type = role === 'freelancer' ? 'Freelancer' : role === 'client' ? 'Client' : 'Admin';
	const access = role === 'manager' ? 'Manager' : 'Staff';

	const [row] = await query<{ id: number }>(
		`
		SET XACT_ABORT ON;
		BEGIN TRANSACTION;

		INSERT INTO [USER] (full_name, email, password_hash, user_type)
		VALUES (@name, @email, @hash, @type);

		DECLARE @id INT = SCOPE_IDENTITY();

		IF @type = 'Freelancer'
			INSERT INTO FREELANCER (user_id) VALUES (@id);
		ELSE IF @type = 'Client'
			INSERT INTO CLIENT (user_id, client_type, display_name, country)
			VALUES (@id, 'Individual', @name, 'Sri Lanka');
		ELSE
			INSERT INTO ADMIN_STAFF (user_id, department, access_level)
			VALUES (@id, 'General', @access);

		COMMIT TRANSACTION;

		SELECT @id AS id;`,
		{ name, email, hash: passwordHash, type, access }
	);
	return row.id;
}
