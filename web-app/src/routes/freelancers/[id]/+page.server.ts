import { error } from '@sveltejs/kit';
import { date, money, rating } from '#lib/format.ts';
import { getPublicFreelancer, listReviewsFor } from '#lib/server/controllers/freelancers.ts';
import { listFreelancerSkills, listServices } from '#lib/server/controllers/freelancer/profile.ts';
import { reviewRows } from '#lib/server/review-rows.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const id = Number(params.id);
	const f = await getPublicFreelancer(id);
	if (!f) error(404, 'Freelancer not found');

	const [skills, services, reviews] = await Promise.all([
		listFreelancerSkills(id),
		listServices(id),
		listReviewsFor(id)
	]);

	return {
		freelancer: {
			name: f.freelancer_name,
			bio: f.bio,
			rate: f.hourly_rate == null ? '–' : money(f.hourly_rate) + '/h',
			experience: f.experience_years,
			completed: f.completed_projects,
			active: f.active_projects,
			rating: rating(f.avg_rating),
			stars: Math.round(f.avg_rating ?? 0),
			reviewCount: f.review_count as number,
			joined: date(f.created_at)
		},
		skills: skills.map((s) => ({ name: s.skill_name, level: s.proficiency_level })),
		services: services
			.filter((s) => s.is_active)
			.map((s) => ({
				id: s.service_id,
				title: s.service_title,
				category: s.category_name,
				price: money(s.base_price),
				days: s.delivery_days
			})),
		reviews: reviewRows(reviews)
	};
};
