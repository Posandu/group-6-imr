import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	return {
		category: url.searchParams.get('category') ?? '',
		skill: url.searchParams.get('skill') ?? ''
	};
};
