import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	return { skill: url.searchParams.get('skill') ?? '' };
};
