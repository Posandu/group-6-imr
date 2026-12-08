import { query } from '../../db.ts';

export const listCategoriesWithCounts = () =>
	query(`
		SELECT c.category_id, c.category_name, c.description,
		       (SELECT COUNT(*) FROM AI_SKILL s WHERE s.category_id = c.category_id) AS skills
		FROM AI_CATEGORY c
		ORDER BY c.category_name`);

export const listSkills = () =>
	query(`
		SELECT s.skill_id, s.skill_name, s.category_id, c.category_name AS category,
		       (SELECT COUNT(*) FROM FREELANCER_SKILL fs WHERE fs.skill_id = s.skill_id) AS freelancers
		FROM AI_SKILL s
		JOIN AI_CATEGORY c ON c.category_id = s.category_id
		ORDER BY c.category_name, s.skill_name`);
