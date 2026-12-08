import { freelancerCard } from '#lib/server/cards.ts';
import { searchFreelancers } from '#lib/server/controllers/freelancers.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const skill = (url.searchParams.get('skill') ?? '').trim();
	const freelancers = await searchFreelancers(skill);
	return { skill, freelancers: freelancers.map((f) => freelancerCard(f)) };
};
