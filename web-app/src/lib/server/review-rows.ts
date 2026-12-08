import { date } from '#lib/format.ts';

export const reviewRows = (rows: Record<string, any>[]) =>
	rows.map((r) => ({
		id: r.review_id as number,
		rating: r.rating as number,
		comment: r.comment as string | null,
		reviewer: r.reviewer_name as string,
		project: r.project_title as string,
		date: date(r.review_date)
	}));
