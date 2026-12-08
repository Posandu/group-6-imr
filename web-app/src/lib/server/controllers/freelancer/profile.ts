import { query } from '../../db.ts';

export async function getFreelancerProfile(freelancerId: number) {
	const [row] = await query(
		`
		SELECT f.user_id, u.full_name, u.phone, f.bio, f.hourly_rate, f.experience_years
		FROM FREELANCER f
		JOIN [USER] u ON u.user_id = f.user_id
		WHERE f.user_id = @freelancerId`,
		{ freelancerId }
	);
	return row;
}

export const listFreelancerSkills = (freelancerId: number) =>
	query<{ skill_id: number; skill_name: string; proficiency_level: string }>(
		`
		SELECT s.skill_id, s.skill_name, fs.proficiency_level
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

export const listOtherSkills = (freelancerId: number) =>
	query<{ skill_id: number; skill_name: string }>(
		`
		SELECT skill_id, skill_name
		FROM AI_SKILL
		WHERE skill_id NOT IN (SELECT skill_id FROM FREELANCER_SKILL WHERE freelancer_id = @freelancerId)
		ORDER BY skill_name`,
		{ freelancerId }
	);

export const saveFreelancerProfile = (
	freelancerId: number,
	p: { name: string; phone: string; bio: string; rate: number | null; experience: number }
) =>
	query(
		`
		SET XACT_ABORT ON;
		BEGIN TRANSACTION;

		UPDATE [USER] SET full_name = @name, phone = NULLIF(@phone, '') WHERE user_id = @freelancerId;

		UPDATE FREELANCER
		SET bio = NULLIF(@bio, ''), hourly_rate = @rate, experience_years = @experience
		WHERE user_id = @freelancerId;

		COMMIT TRANSACTION;`,
		{ freelancerId, ...p }
	);

export const addFreelancerSkill = (freelancerId: number, skillId: number, level: string) =>
	query(
		`
		INSERT INTO FREELANCER_SKILL (freelancer_id, skill_id, proficiency_level)
		VALUES (@freelancerId, @skillId, @level)`,
		{ freelancerId, skillId, level }
	);

export const removeFreelancerSkill = (freelancerId: number, skillId: number) =>
	query(
		`DELETE FROM FREELANCER_SKILL WHERE freelancer_id = @freelancerId AND skill_id = @skillId`,
		{
			freelancerId,
			skillId
		}
	);

export const addService = (
	freelancerId: number,
	s: { title: string; description: string; categoryId: number; price: number; days: number }
) =>
	query(
		`
		INSERT INTO AI_SERVICE (service_title, description, base_price, delivery_days, freelancer_id, category_id)
		VALUES (@title, NULLIF(@description, ''), @price, @days, @freelancerId, @categoryId)`,
		{ freelancerId, ...s }
	);

// services already linked to a project are hidden instead of deleted
export const removeService = (freelancerId: number, serviceId: number) =>
	query(
		`
		IF EXISTS (SELECT 1 FROM PROJECT WHERE service_id = @serviceId)
			UPDATE AI_SERVICE SET is_active = 0
			WHERE service_id = @serviceId AND freelancer_id = @freelancerId;
		ELSE
			DELETE FROM AI_SERVICE
			WHERE service_id = @serviceId AND freelancer_id = @freelancerId;`,
		{ freelancerId, serviceId }
	);
