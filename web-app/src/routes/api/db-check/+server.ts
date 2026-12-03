import { json } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';

export async function GET() {
	const pool = await db();
	const result = await pool.request().query('SELECT DB_NAME() AS db, SYSDATETIME() AS now');
	return json(result.recordset[0]);
}
