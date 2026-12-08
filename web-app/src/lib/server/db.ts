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

type Params = Record<string, unknown>;
type Row = Record<string, any>;

async function request(params: Params = {}) {
	const req = (await db()).request();
	for (const [name, value] of Object.entries(params)) req.input(name, value);
	return req;
}

// raw sql with @named params, returns the rows
export async function query<T = Row>(text: string, params?: Params): Promise<T[]> {
	return (await (await request(params)).query<T>(text)).recordset;
}

export async function procedure<T = Row>(name: string, params?: Params): Promise<T[]> {
	return (await (await request(params)).execute<T>(name)).recordset;
}

export { sql };

// 547 = foreign key / check conflict, 2627 and 2601 = duplicate
export const sqlError = (err: unknown) => (err as { number?: number })?.number ?? 0;
