import sql from 'mssql';
import { DB_URL } from '$app/env/private';

let pool: Promise<sql.ConnectionPool> | undefined;

export function db() {
	if (!pool) {
		if (!DB_URL) throw new Error('DB_URL is not set');
		pool = new sql.ConnectionPool(DB_URL).connect().catch((err) => {
			pool = undefined;
			throw err;
		});
	}
	return pool;
}

export { sql };
