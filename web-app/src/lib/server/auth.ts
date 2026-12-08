import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import type { Cookies } from '@sveltejs/kit';
import { SESSION_SECRET } from '$app/env/private';
import type { Role } from '#lib/roles.ts';

export type User = { id: number; name: string; role: Role };

// cookie is base64url(json).signature, so it can't be edited to become someone else
const sign = (data: string) =>
	createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');

export function getUser(cookies: Cookies): User | null {
	const [data, sig] = (cookies.get('session') ?? '').split('.');
	if (!data || !sig) return null;

	const expected = Buffer.from(sign(data));
	const given = Buffer.from(sig);
	if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;

	try {
		return JSON.parse(Buffer.from(data, 'base64url').toString()) as User;
	} catch {
		return null;
	}
}

export function setUser(cookies: Cookies, user: User) {
	const data = Buffer.from(JSON.stringify(user)).toString('base64url');
	cookies.set('session', `${data}.${sign(data)}`, {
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
