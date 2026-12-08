import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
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

// stored as salt:hash
export function hashPassword(password: string) {
	const salt = randomBytes(16).toString('hex');
	return `${salt}:${scryptSync(password, salt, 32).toString('hex')}`;
}

export function checkPassword(password: string, stored: string) {
	const [salt, hash] = stored.split(':');
	if (!salt || !hash) return false;
	const given = scryptSync(password, salt, 32);
	const expected = Buffer.from(hash, 'hex');
	return expected.length === given.length && timingSafeEqual(given, expected);
}
