import { averageRating, d, money, skillsOf } from '#lib/server/demo.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	const skill = (url.searchParams.get('skill') ?? '').trim().toLowerCase();

	return {
		skill: url.searchParams.get('skill') ?? '',
		freelancers: d.freelancers
			.filter(
				(f) => d.users.find((u) => u.user_id === f.freelancer_id)?.account_status === 'Active'
			)
			.map((f) => ({ ...f, skills: skillsOf(f.freelancer_id).map((s) => s.skill_name) }))
			.filter((f) => !skill || f.skills.some((s) => s.toLowerCase().includes(skill)))
			.map((f) => ({
				id: f.freelancer_id,
				name: f.full_name,
				bio: f.bio,
				experience: f.experience_years,
				skills: f.skills,
				rate: money(f.hourly_rate) + '/h',
				rating: averageRating(f.freelancer_id)?.toFixed(1) ?? '–'
			}))
	};
};
