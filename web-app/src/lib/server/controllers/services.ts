import { query } from '../db.ts';

const SERVICES = `
	SELECT s.service_id, s.service_title, s.description, s.base_price, s.delivery_days,
	       s.category_id, c.category_name, s.freelancer_id, u.full_name AS freelancer_name,
	       dbo.fn_FreelancerAvgRating(s.freelancer_id) AS avg_rating,
	       (SELECT COUNT(*) FROM PROJECT p WHERE p.service_id = s.service_id) AS orders
	FROM AI_SERVICE s
	JOIN AI_CATEGORY c ON c.category_id = s.category_id
	JOIN [USER] u      ON u.user_id = s.freelancer_id
	WHERE s.is_active = 1 AND u.account_status = 'Active'`;

// active services from active freelancers, filtered by category and title
export const listServices = (categoryId: number, search: string) =>
	query(
		`${SERVICES}
		  AND (@categoryId = 0 OR s.category_id = @categoryId)
		  AND (@search = '' OR s.service_title LIKE '%' + @search + '%'
		       OR s.description LIKE '%' + @search + '%')
		ORDER BY orders DESC, s.service_title`,
		{ categoryId, search }
	);

export async function getService(serviceId: number) {
	const [row] = await query(`${SERVICES} AND s.service_id = @serviceId`, { serviceId });
	return row;
}

// the freelancer's skills in this service's category, to pre-tick on the request form
export const serviceSkills = (serviceId: number) =>
	query<{ skill_id: number; proficiency_level: string }>(
		`
		SELECT fs.skill_id, fs.proficiency_level
		FROM AI_SERVICE s
		JOIN FREELANCER_SKILL fs ON fs.freelancer_id = s.freelancer_id
		JOIN AI_SKILL sk         ON sk.skill_id = fs.skill_id AND sk.category_id = s.category_id
		WHERE s.service_id = @serviceId`,
		{ serviceId }
	);
