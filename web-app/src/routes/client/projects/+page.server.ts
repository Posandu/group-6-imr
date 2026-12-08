import { budget, date, money } from '#lib/format.ts';
import { clientSummary } from '#lib/server/controllers/dashboards.ts';
import { listClientProjects } from '#lib/server/controllers/client/projects.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const [projects, s] = await Promise.all([
		listClientProjects(locals.user!.id),
		clientSummary(locals.user!.id)
	]);
	return {
		summary: { ...s, total_spent: money(s.total_spent) },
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
