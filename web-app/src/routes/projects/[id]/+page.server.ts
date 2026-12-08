import { error, fail } from '@sveltejs/kit';
import { budget, date } from '#lib/format.ts';
import { getProject, hasApplied, listProjectSkills } from '#lib/server/controllers/projects.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const id = Number(params.id);
	const p = await getProject(id);
	if (!p) error(404, 'Project not found');

	const [skills, alreadyApplied] = await Promise.all([
		listProjectSkills(id),
		locals.user?.role === 'freelancer' ? hasApplied(id, locals.user.id) : false
	]);

	return {
		id: params.id,
		project: {
			title: p.title,
			description: p.description,
			status: p.project_status,
			area: p.category_name,
			budget: budget(p.budget_min, p.budget_max),
			deadline: date(p.deadline),
			posted: date(p.posted_at),
			client: p.client_name,
			skills: skills.map((s) => s.skill_name)
		},
		alreadyApplied
	};
};

export const actions: Actions = {
	submitProposal: ({ locals }) => {
		if (locals.user?.role !== 'freelancer') return fail(403);
		return { success: true };
	}
};
