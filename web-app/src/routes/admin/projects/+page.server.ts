import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	return { status: url.searchParams.get('status') ?? '' };
};
