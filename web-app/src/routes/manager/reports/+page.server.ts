import { money } from '#lib/format.ts';
import {
	platformStats,
	projectsByCategory,
	projectsByStatus,
	revenueReport,
	serviceReport,
	topClients,
	topFreelancers
} from '#lib/server/controllers/manager/reports.ts';
import type { PageServerLoad } from './$types';

type Row = { label: string; value: string; share: number; rating: string | null };

const ranked = <T extends { label: string; n: number }>(
	rows: T[],
	format: (row: T) => string
): Row[] => {
	const max = Math.max(...rows.map((r) => r.n), 1);
	return rows.map((r) => ({
		label: r.label,
		value: format(r),
		share: r.n / max,
		rating: 'avg_rating' in r && r.avg_rating != null ? Number(r.avg_rating).toFixed(1) : null
	}));
};

export const load: PageServerLoad = async () => {
	const stats = await platformStats();

	// the 6 months up to the latest completed payment
	const last: Date = stats.last_payment ?? new Date();
	const months = Array.from(
		{ length: 6 },
		(_, i) => new Date(Date.UTC(last.getUTCFullYear(), last.getUTCMonth() - 5 + i, 1))
	);
	const end = new Date(Date.UTC(last.getUTCFullYear(), last.getUTCMonth() + 1, 0));

	const [report, byStatus, byCategory, freelancers, clients, services] = await Promise.all([
		revenueReport(months[0], end),
		projectsByStatus(),
		projectsByCategory(),
		topFreelancers(),
		topClients(),
		serviceReport()
	]);

	const feeFor = (m: Date) =>
		report
			.filter((r) => r.year === m.getUTCFullYear() && r.month === m.getUTCMonth() + 1)
			.reduce((s, r) => s + r.platform_revenue, 0);
	const fees = months.map(feeFor);
	const maxFee = Math.max(...fees, 1);

	return {
		stats: {
			projects: stats.projects,
			openProjects: stats.open_projects,
			revenue: money(stats.revenue),
			payments: stats.payments,
			freelancers: stats.freelancers,
			activeFreelancers: stats.active_freelancers,
			clients: stats.clients,
			countries: stats.countries
		},
		revenue: months.map((m, i) => ({
			label: m.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }),
			value: money(fees[i]),
			share: fees[i] / maxFee,
			current: i === months.length - 1
		})),
		byStatus: ranked(byStatus, (r) => String(r.n)),
		topFreelancers: ranked(freelancers, (r) => money(r.n)),
		popularAreas: ranked(byCategory, (r) => `${r.n} project${r.n === 1 ? '' : 's'}`),
		topClients: ranked(clients, (r) => money(r.n)),
		services: services.map((s) => ({
			id: s.service_id,
			title: s.service_title,
			category: s.category_name,
			freelancer: s.freelancer_name,
			price: money(s.base_price),
			ordered: s.projects_ordered,
			completed: s.projects_completed,
			revenue: money(s.total_revenue),
			fees: money(s.platform_revenue)
		}))
	};
};
