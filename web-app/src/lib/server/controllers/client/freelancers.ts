import { query } from '../../db.ts';

export const searchFreelancers = (skill: string) =>
	query(
		`
		SELECT f.user_id, u.full_name, f.bio, f.experience_years, f.hourly_rate,
		       dbo.fn_FreelancerAvgRating(f.user_id) AS avg_rating,
		       (SELECT STRING_AGG(s.skill_name, '|')
		          FROM FREELANCER_SKILL fs
		          JOIN AI_SKILL s ON s.skill_id = fs.skill_id
		         WHERE fs.freelancer_id = f.user_id) AS skills
		FROM FREELANCER f
		JOIN [USER] u ON u.user_id = f.user_id
		WHERE u.account_status = 'Active'
		  AND (@skill = '' OR EXISTS (
		        SELECT 1 FROM FREELANCER_SKILL fs
		        JOIN AI_SKILL s ON s.skill_id = fs.skill_id
		        WHERE fs.freelancer_id = f.user_id AND s.skill_name LIKE '%' + @skill + '%'))
		ORDER BY avg_rating DESC, u.full_name`,
		{ skill }
	);
