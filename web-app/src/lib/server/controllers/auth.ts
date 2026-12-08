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

export async function findAccount(email: string) {
	const [row] = await query<Account>(`${ACCOUNTS} AND u.email = @email`, { email });
	return row;
}

export async function registerUser(
	name: string,
	email: string,
	passwordHash: string,
	role: 'freelancer' | 'client',
	client = { type: 'Individual', organization: '', industry: '', country: '' }
) {
	const [row] = await query<{ id: number }>(
		`
		SET XACT_ABORT ON;
		BEGIN TRANSACTION;

		INSERT INTO [USER] (full_name, email, password_hash, user_type)
		VALUES (@name, @email, @hash, @type);

		DECLARE @id INT = SCOPE_IDENTITY();

		IF @type = 'Freelancer'
			INSERT INTO FREELANCER (user_id) VALUES (@id);
		ELSE
			INSERT INTO CLIENT (user_id, client_type, display_name, organization_name, industry, country)
			VALUES (@id, @clientType, @name, NULLIF(@organization, ''), NULLIF(@industry, ''), @country);

		COMMIT TRANSACTION;

		SELECT @id AS id;`,
		{
			name,
			email,
			hash: passwordHash,
			type: role === 'freelancer' ? 'Freelancer' : 'Client',
			clientType: client.type,
			organization: client.organization,
			industry: client.industry,
			country: client.country
		}
	);
	return row.id;
}

export async function isActive(userId: number) {
	const [row] = await query(
		`SELECT 1 AS ok FROM [USER] WHERE user_id = @userId AND account_status = 'Active'`,
		{ userId }
	);
	return !!row;
}
