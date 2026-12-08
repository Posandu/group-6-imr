import { query } from '../../db.ts';

export async function getFreelancerProfile(freelancerId: number) {
	const [row] = await query(
		`
		SELECT u.full_name, f.bio, f.hourly_rate, f.experience_years
		FROM FREELANCER f
		JOIN [USER] u ON u.user_id = f.user_id
		WHERE f.user_id = @freelancerId`,
		{ freelancerId }
	);
	return row;
}

export const listFreelancerSkills = (freelancerId: number) =>
	query<{ skill_name: string }>(
		`
		SELECT s.skill_name
		FROM FREELANCER_SKILL fs
		JOIN AI_SKILL s ON s.skill_id = fs.skill_id
		WHERE fs.freelancer_id = @freelancerId
		ORDER BY s.skill_name`,
		{ freelancerId }
	);

export const listServices = (freelancerId: number) =>
	query(
		`
		SELECT s.service_id, s.service_title, c.category_name, s.base_price, s.delivery_days, s.is_active
		FROM AI_SERVICE s
		JOIN AI_CATEGORY c ON c.category_id = s.category_id
		WHERE s.freelancer_id = @freelancerId
		ORDER BY s.service_title`,
		{ freelancerId }
	);
