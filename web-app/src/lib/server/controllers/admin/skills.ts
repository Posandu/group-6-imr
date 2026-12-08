import { query } from '../../db.ts';

export const listCategoriesWithCounts = () =>
	query(`
		SELECT c.category_id, c.category_name, c.description, u.full_name AS managed_by,
		       (SELECT COUNT(*) FROM AI_SKILL s WHERE s.category_id = c.category_id) AS skills
		FROM AI_CATEGORY c
		LEFT JOIN [USER] u ON u.user_id = c.managed_by
		ORDER BY c.category_name`);

export const listSkills = () =>
	query(`
		SELECT s.skill_id, s.skill_name, s.category_id, c.category_name AS category,
		       (SELECT COUNT(*) FROM FREELANCER_SKILL fs WHERE fs.skill_id = s.skill_id) AS freelancers
		FROM AI_SKILL s
		JOIN AI_CATEGORY c ON c.category_id = s.category_id
		ORDER BY c.category_name, s.skill_name`);

export const addSkill = (name: string, categoryId: number) =>
	query(`INSERT INTO AI_SKILL (skill_name, category_id) VALUES (@name, @categoryId)`, {
		name,
		categoryId
	});

export const renameSkill = (skillId: number, name: string) =>
	query(`UPDATE AI_SKILL SET skill_name = @name WHERE skill_id = @skillId`, { skillId, name });

export const deleteSkill = (skillId: number) =>
	query(`DELETE FROM AI_SKILL WHERE skill_id = @skillId`, { skillId });

export const addCategory = (name: string, description: string, adminId: number) =>
	query(
		`INSERT INTO AI_CATEGORY (category_name, description, managed_by)
		 VALUES (@name, NULLIF(@description, ''), @adminId)`,
		{ name, description, adminId }
	);

export const renameCategory = (categoryId: number, name: string) =>
	query(`UPDATE AI_CATEGORY SET category_name = @name WHERE category_id = @categoryId`, {
		categoryId,
		name
	});

export const deleteCategory = (categoryId: number) =>
	query(`DELETE FROM AI_CATEGORY WHERE category_id = @categoryId`, { categoryId });
