import { budget, client, d, freelancer, money, project, proposalCount } from '#lib/server/demo.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
	const status = url.searchParams.get('status') ?? '';
	const projects = d.projects.filter((p) => !status || p.project_status === status);

	return {
		status,
		statuses: [...new Set(d.projects.map((p) => p.project_status))],
		projects: projects.map((p) => {
			const c = client(p.client_id);
			return {
				id: p.project_id,
				title: p.title,
				client: c.organization_name ?? c.display_name,
				budget: budget(p),
				proposals: proposalCount(p.project_id),
				status: p.project_status
			};
		}),
		proposals: d.proposals
			.filter((pr) => projects.some((p) => p.project_id === pr.project_id))
			.map((pr) => ({
				id: pr.proposal_id,
				project: project(pr.project_id)!.title,
				freelancer: freelancer(pr.freelancer_id).full_name,
				bid: money(pr.bid_amount),
				status: pr.proposal_status
			}))
	};
};
