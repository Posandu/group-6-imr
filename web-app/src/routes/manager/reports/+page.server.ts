import { money, plural, rating } from '#lib/format.ts';
import {
	platformStats,
	projectsByCategory,
	projectsByStatus,
	projectsPerMonth,
	revenueReport,
	serviceReport,
	topClients,
	topFreelancers
} from '#lib/server/controllers/manager/reports.ts';
import type { PageServerLoad } from './$types';

const ranked = (
	rows: { label: string; n: number; avg_rating?: number | null }[],
	format: (n: number) => string
) => {
	const max = Math.max(...rows.map((r) => r.n), 1);
	return rows.map((r) => ({
		label: r.label,
		value: format(r.n),
		share: r.n / max,
		rating: rating(r.avg_rating ?? null)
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

	const [report, posted, byStatus, byCategory, freelancers, clients, services] = await Promise.all([
		revenueReport(months[0], end),
		projectsPerMonth(months[0], end),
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
	const counts = months.map(
		(m) =>
			posted.find((r) => r.year === m.getUTCFullYear() && r.month === m.getUTCMonth() + 1)?.n ?? 0
	);
	const maxCount = Math.max(...counts, 1);
	const label = (m: Date) => m.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });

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
		projectsTrend: months.map((m, i) => ({
			label: label(m),
			value: String(counts[i]),
			share: counts[i] / maxCount,
			current: i === months.length - 1
		})),
		revenue: months.map((m, i) => ({
			label: label(m),
			value: money(fees[i]),
			share: fees[i] / maxFee,
			current: i === months.length - 1
		})),
		byStatus: ranked(byStatus, String),
		topFreelancers: ranked(freelancers, money),
		popularAreas: ranked(byCategory.slice(0, 5), (n) => plural(n, 'project')),
		topClients: ranked(clients, money),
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
