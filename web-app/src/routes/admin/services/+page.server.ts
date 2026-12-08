import { money } from '#lib/format.ts';
import { listServices, setServiceActive } from '#lib/server/controllers/admin/services.ts';
import { pageFrom, pagesOf } from '#lib/server/paging.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const q = (url.searchParams.get('q') ?? '').trim();
	const state = url.searchParams.get('state') ?? '';
	const page = pageFrom(url);
	const services = await listServices(q, state, page);
	return {
		q,
		state,
		page,
		pages: pagesOf(services),
		services: services.map((s) => ({
			id: s.service_id,
			title: s.service_title,
			area: s.category_name,
			freelancerId: s.freelancer_id,
			freelancer: s.freelancer_name,
			price: money(s.base_price),
			days: s.delivery_days,
			orders: s.orders,
			active: !!s.is_active
		}))
	};
};

export const actions: Actions = {
	toggle: async ({ request }) => {
		const form = await request.formData();
		const active = form.get('active') === '1';
		await setServiceActive(Number(form.get('id')), active);
		return { toast: active ? 'Service shown again' : 'Service hidden from the catalog' };
	}
};
