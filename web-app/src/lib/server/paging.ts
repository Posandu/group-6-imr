export const PAGE_SIZE = 20;

export const pageFrom = (url: URL, param = 'page') =>
	Math.max(1, Number(url.searchParams.get(param)) || 1);

// rows carry COUNT(*) OVER () AS total
export const pagesOf = (rows: { total?: number }[]) =>
	Math.max(1, Math.ceil((rows[0]?.total ?? 0) / PAGE_SIZE));
