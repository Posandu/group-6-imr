export const roles = ['freelancer', 'client', 'admin', 'manager'] as const;

export type Role = (typeof roles)[number];

export const homes: Record<Role, string> = {
	freelancer: '/freelancer/assignments',
	client: '/client/projects',
	admin: '/admin/users',
	manager: '/manager/reports'
};
