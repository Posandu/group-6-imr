import type { Cookies } from '@sveltejs/kit';
import type { Role } from '#lib/roles.ts';

export type User = { id: number; name: string; role: Role };

export function getUser(cookies: Cookies): User | null {
	const raw = cookies.get('session');
	if (!raw) return null;
	try {
		return JSON.parse(raw) as User;
	} catch {
		return null;
	}
}

export function setUser(cookies: Cookies, user: User) {
	cookies.set('session', JSON.stringify(user), {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		maxAge: 60 * 60 * 24 * 7
	});
}

export function clearUser(cookies: Cookies) {
	cookies.delete('session', { path: '/' });
}
