import { budget, d, date, proposalCount } from '#lib/server/demo.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	return {
		projects: d.projects
			.filter((p) => p.client_id === locals.user?.id)
			.toSorted((a, b) => b.posted_at.localeCompare(a.posted_at))
			.map((p) => ({
				id: p.project_id,
				title: p.title,
				budget: budget(p),
				deadline: date(p.deadline),
				status: p.project_status,
				proposals: proposalCount(p.project_id)
			}))
	};
};
