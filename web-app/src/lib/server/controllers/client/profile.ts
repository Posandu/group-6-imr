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

export const saveClientProfile = (
	clientId: number,
	p: {
		name: string;
		phone: string;
		type: string;
		organization: string;
		industry: string;
		country: string;
	}
) =>
	query(
		`
		SET XACT_ABORT ON;
		BEGIN TRANSACTION;

		UPDATE [USER] SET phone = NULLIF(@phone, '') WHERE user_id = @clientId;

		UPDATE CLIENT
		SET client_type = @type,
		    display_name = @name,
		    organization_name = NULLIF(@organization, ''),
		    industry = NULLIF(@industry, ''),
		    country = @country
		WHERE user_id = @clientId;

		COMMIT TRANSACTION;`,
		{ clientId, ...p }
	);
