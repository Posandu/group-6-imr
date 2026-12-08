import { error, fail, redirect } from '@sveltejs/kit';
import { budget, date } from '#lib/format.ts';
import {
	getProject,
	hasApplied,
	listProjectSkills,
	submitProposal
} from '#lib/server/controllers/projects.ts';
import { sqlError } from '#lib/server/db.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const id = Number(params.id);
	const p = await getProject(id);
	if (!p) error(404, 'Project not found');

	if (locals.user?.id === p.client_id) redirect(303, `/client/projects/${id}/proposals`);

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
			proposals: p.proposals as number,
			skills: skills.map((s) => ({
				name: s.skill_name,
				level: s.required_level,
				mandatory: s.is_mandatory
			})),
			service: p.service_id
				? {
						title: p.service_title as string,
						freelancerId: p.service_freelancer_id as number,
						freelancer: p.service_freelancer_name as string
					}
				: null
		},
		alreadyApplied
	};
};

export const actions: Actions = {
	submitProposal: async ({ request, params, locals }) => {
		if (locals.user?.role !== 'freelancer') return fail(403);
		const form = await request.formData();
		const bid = Number(form.get('bid'));
		const days = Number(form.get('timeline'));
		const note = String(form.get('note') ?? '').trim();
		if (!(bid > 0) || !(days > 0) || !note)
			return fail(400, { message: 'Bid, days and a cover note are required' });

		const p = await getProject(Number(params.id));
		if (!p || p.project_status !== 'Open')
			return fail(400, { message: 'This project is no longer taking proposals' });
		if (bid < p.budget_min || bid > p.budget_max)
			return fail(400, {
				message: `Your bid must be within the budget, ${budget(p.budget_min, p.budget_max)}`
			});

		try {
			await submitProposal(p.project_id, locals.user.id, bid, days, note);
		} catch (err) {
			if (sqlError(err) === 2627 || sqlError(err) === 2601)
				return fail(400, { message: 'You already sent a proposal for this project' });
			throw err;
		}
		return { toast: 'Proposal sent' };
	}
};
