import { error, fail } from '@sveltejs/kit';
import { budget, category, client, d, date, project, requirementsOf } from '#lib/server/demo.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params, locals }) => {
	const p = project(Number(params.id));
	if (!p) error(404, 'Project not found');
	const c = client(p.client_id);

	return {
		id: params.id,
		project: {
			title: p.title,
			description: p.description,
			status: p.project_status,
			area: category(p.category_id).category_name,
			budget: budget(p),
			deadline: date(p.deadline),
			posted: date(p.posted_at),
			client: c.organization_name ?? c.display_name,
			skills: requirementsOf(p.project_id).map((s) => s.skill_name)
		},
		alreadyApplied: d.proposals.some(
			(pr) => pr.project_id === p.project_id && pr.freelancer_id === locals.user?.id
		)
	};
};

export const actions: Actions = {
	submitProposal: ({ locals }) => {
		if (locals.user?.role !== 'freelancer') return fail(403);
		return { success: true };
	}
};
