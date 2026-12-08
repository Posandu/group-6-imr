import { money, rating } from '#lib/format.ts';
import { listCategories } from '#lib/server/controllers/categories.ts';
import { listServices } from '#lib/server/controllers/services.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const categoryId = Number(url.searchParams.get('category')) || 0;
	const q = (url.searchParams.get('q') ?? '').trim();
	const [categories, services] = await Promise.all([listCategories(), listServices(categoryId, q)]);

	return {
		category: categoryId ? String(categoryId) : '',
		q,
		categories,
		services: services.map((s) => ({
			id: s.service_id,
			title: s.service_title,
			description: s.description,
			price: money(s.base_price),
			days: s.delivery_days,
			category: s.category_name,
			freelancerId: s.freelancer_id,
			freelancer: s.freelancer_name,
			rating: rating(s.avg_rating),
			orders: s.orders
		}))
	};
};
