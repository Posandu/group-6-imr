import { budget, date } from '#lib/format.ts';
import { listClientProjects } from '#lib/server/controllers/client/projects.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const projects = await listClientProjects(locals.user!.id);
	return {
		projects: projects.map((p) => ({
			id: p.project_id,
			title: p.title,
			budget: budget(p.budget_min, p.budget_max),
			deadline: date(p.deadline),
			status: p.project_status,
			proposals: p.proposals
		}))
	};
};
