import { fail } from '@sveltejs/kit';
import { clientTypes } from '#lib/constants.ts';
import { getClientProfile, saveClientProfile } from '#lib/server/controllers/client/profile.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const profile = await getClientProfile(locals.user!.id);
	return { profile, phone: profile?.phone ?? '' };
};

export const actions: Actions = {
	default: async ({ request, locals }) => {
		const form = await request.formData();
		const text = (key: string) => String(form.get(key) ?? '').trim();
		const p = {
			name: text('name'),
			phone: text('phone'),
			type: text('type'),
			organization: text('organization'),
			industry: text('industry'),
			country: text('country')
		};
		if (!p.name || !p.country) return fail(400, { message: 'Name and country are required' });
		if (!clientTypes.includes(p.type)) return fail(400, { message: 'Choose a client type' });
		if (p.type === 'Organization' && !p.organization)
			return fail(400, { message: 'Organization name is required' });

		await saveClientProfile(locals.user!.id, p);
		return { toast: 'Profile saved' };
	}
};
