import { money, rating } from '#lib/format.ts';
import { searchFreelancers } from '#lib/server/controllers/client/freelancers.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const skill = (url.searchParams.get('skill') ?? '').trim();
	const freelancers = await searchFreelancers(skill);

	return {
		skill,
		freelancers: freelancers.map((f) => ({
			id: f.user_id,
			name: f.full_name,
			bio: f.bio,
			experience: f.experience_years,
			skills: f.skills ? (f.skills as string).split('|') : [],
			rate: money(f.hourly_rate) + '/h',
			rating: rating(f.avg_rating) ?? '–'
		}))
	};
};
