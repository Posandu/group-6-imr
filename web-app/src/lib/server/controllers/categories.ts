import { query } from '../db.ts';

export const listCategories = () =>
	query<{ category_id: number; category_name: string; description: string | null }>(`
		SELECT category_id, category_name, description
		FROM AI_CATEGORY
		ORDER BY category_name`);
