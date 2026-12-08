import { budget, money } from '#lib/format.ts';
import {
	listProjects,
	listProposals,
	listStatuses
} from '#lib/server/controllers/admin/projects.ts';
import { pageFrom, pagesOf } from '#lib/server/paging.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url }) => {
	const status = url.searchParams.get('status') ?? '';
	const q = (url.searchParams.get('q') ?? '').trim();
	const page = pageFrom(url);
	const ppage = pageFrom(url, 'ppage');
	const [statuses, projects, proposals] = await Promise.all([
		listStatuses(),
		listProjects(status, q, page),
		listProposals(status, q, ppage)
	]);

	return {
		status,
		q,
		page,
		pages: pagesOf(projects),
		projectCount: projects[0]?.total ?? 0,
		ppage,
		ppages: pagesOf(proposals),
		proposalCount: proposals[0]?.total ?? 0,
		statuses: statuses.map((s) => s.project_status),
		projects: projects.map((p) => ({
			id: p.project_id,
			title: p.title,
			client: p.client_name,
			budget: budget(p.budget_min, p.budget_max),
			proposals: p.proposals,
			status: p.project_status
		})),
		proposals: proposals.map((pr) => ({
			id: pr.proposal_id,
			project: pr.project_title,
			freelancer: pr.freelancer_name,
			bid: money(pr.bid_amount),
			status: pr.proposal_status
		}))
	};
};
