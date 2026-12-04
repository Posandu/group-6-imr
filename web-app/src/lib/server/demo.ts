import * as d from '#lib/demo-data.js';
import type { Role } from '#lib/roles.ts';

export { d };

export const category = (id: number) => d.aiCategories.find((c) => c.category_id === id)!;
export const project = (id: number) => d.projects.find((p) => p.project_id === id);
export const freelancer = (id: number) => d.freelancers.find((f) => f.freelancer_id === id)!;
export const client = (id: number) => d.clients.find((c) => c.client_id === id)!;
export const assignment = (id: number) => d.assignments.find((a) => a.assignment_id === id);

export function roleOf(userId: number): Role | null {
	if (d.freelancers.some((f) => f.freelancer_id === userId)) return 'freelancer';
	if (d.clients.some((c) => c.client_id === userId)) return 'client';
	const staff = d.adminStaff.find((s) => s.staff_id === userId);
	if (staff) return staff.access_level === 'Manager' ? 'manager' : 'admin';
	return null;
}

export function userName(userId: number) {
	return (
		d.freelancers.find((f) => f.freelancer_id === userId)?.full_name ??
		d.clients.find((c) => c.client_id === userId)?.display_name ??
		d.adminStaff.find((s) => s.staff_id === userId)?.full_name ??
		`User #${userId}`
	);
}

export function demoLogin(email: string, role: Role) {
	const byEmail = d.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
	const user =
		byEmail && roleOf(byEmail.user_id) === role
			? byEmail
			: d.users.find((u) => roleOf(u.user_id) === role)!;
	return { id: user.user_id, name: userName(user.user_id), role };
}

export function skillsOf(freelancerId: number) {
	return d.freelancerSkills
		.filter((fs) => fs.freelancer_id === freelancerId)
		.map((fs) => d.aiSkills.find((s) => s.skill_id === fs.skill_id)!);
}

export function requirementsOf(projectId: number) {
	return d.projectRequirements
		.filter((r) => r.project_id === projectId)
		.map((r) => d.aiSkills.find((s) => s.skill_id === r.skill_id)!);
}

export function averageRating(userId: number) {
	const ratings = d.reviews.filter((r) => r.reviewee_id === userId).map((r) => r.rating);
	return ratings.length ? ratings.reduce((a, b) => a + b, 0) / ratings.length : null;
}

export function paidFor(assignmentId: number) {
	return d.payments
		.filter((p) => p.assignment_id === assignmentId && p.payment_status === 'Completed')
		.reduce((sum, p) => sum + p.amount, 0);
}

export const proposalCount = (projectId: number) =>
	d.proposals.filter((p) => p.project_id === projectId).length;

export const money = (n: number) =>
	'$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export const budget = (p: { budget_min: number; budget_max: number }) =>
	`${money(p.budget_min)} – ${money(p.budget_max)}`;

export const date = (iso: string | null) =>
	iso
		? new Date(iso.slice(0, 10) + 'T00:00:00Z').toLocaleDateString('en-GB', {
				day: 'numeric',
				month: 'short',
				year: 'numeric',
				timeZone: 'UTC'
			})
		: '';
