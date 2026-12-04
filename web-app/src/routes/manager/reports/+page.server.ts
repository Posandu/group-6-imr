import {
	averageRating,
	category,
	client,
	d,
	freelancer,
	money,
	project
} from '#lib/server/demo.ts';
import type { PageServerLoad } from './$types';

type Row = { label: string; value: string; share: number };

const tally = <T>(items: T[], key: (x: T) => string, amount: (x: T) => number = () => 1) => {
	const m = new Map<string, number>();
	for (const x of items) m.set(key(x), (m.get(key(x)) ?? 0) + amount(x));
	return [...m].toSorted((a, b) => b[1] - a[1]);
};

const ranked = (
	entries: [string, number][],
	format: (label: string, n: number) => string
): Row[] => {
	const max = Math.max(...entries.map(([, n]) => n), 1);
	return entries.map(([label, n]) => ({ label, value: format(label, n), share: n / max }));
};

const monthLabel = (key: string) =>
	new Date(key + '-01T00:00:00Z').toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });

export const load: PageServerLoad = () => {
	const completed = d.payments.filter((p) => p.payment_status === 'Completed');
	const clientOf = (p: (typeof completed)[number]) => {
		const a = d.assignments.find((x) => x.assignment_id === p.assignment_id)!;
		const c = client(project(a.project_id)!.client_id);
		return c.organization_name ?? c.display_name;
	};

	const feesByMonth = new Map(
		tally(
			completed,
			(p) => p.transaction_date.slice(0, 7),
			(p) => p.platform_fee
		)
	);
	const months = Array.from({ length: 6 }, (_, i) => `2026-${String(7 + i).padStart(2, '0')}`);
	const maxFee = Math.max(...months.map((m) => feesByMonth.get(m) ?? 0), 1);
	const lastWithRevenue = months.findLast((m) => feesByMonth.has(m));

	const ratingByName = new Map(
		d.freelancers.map((f) => [f.full_name, averageRating(f.freelancer_id)])
	);

	return {
		stats: {
			projects: d.projects.length,
			openProjects: d.projects.filter((p) => p.project_status === 'Open').length,
			revenue: money(completed.reduce((s, p) => s + p.platform_fee, 0)),
			payments: completed.length,
			freelancers: d.freelancers.length,
			activeFreelancers: new Set(
				d.assignments
					.filter((a) => a.assignment_status === 'In-Progress')
					.map((a) => a.freelancer_id)
			).size,
			clients: d.clients.length,
			countries: new Set(d.clients.map((c) => c.country)).size
		},
		revenue: months.map((m) => ({
			label: monthLabel(m),
			value: money(feesByMonth.get(m) ?? 0),
			share: (feesByMonth.get(m) ?? 0) / maxFee,
			current: m === lastWithRevenue
		})),
		byStatus: ranked(
			tally(d.projects, (p) => p.project_status.replace('-P', ' p')),
			(_, n) => String(n)
		),
		topFreelancers: ranked(
			tally(
				d.assignments,
				(a) => freelancer(a.freelancer_id).full_name,
				(a) => a.agreed_amount
			).slice(0, 5),
			(name, n) => {
				const r = ratingByName.get(name);
				return money(n) + (r ? ` · ★ ${r.toFixed(1)}` : '');
			}
		),
		popularAreas: ranked(
			tally(d.projects, (p) => category(p.category_id).category_name),
			(_, n) => `${n} project${n === 1 ? '' : 's'}`
		),
		topClients: ranked(tally(completed, clientOf, (p) => p.amount).slice(0, 5), (_, n) => money(n))
	};
};
