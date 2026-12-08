import { query } from '../../db.ts';

export async function getClientProfile(clientId: number) {
	const [row] = await query(
		`
		SELECT c.client_type, c.display_name, c.organization_name, c.industry, c.country, u.phone
		FROM CLIENT c
		JOIN [USER] u ON u.user_id = c.user_id
		WHERE c.user_id = @clientId`,
		{ clientId }
	);
	return row;
}
