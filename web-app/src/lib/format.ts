export const money = (n: number | null) =>
	'Rs. ' +
	(n ?? 0).toLocaleString('en-US', {
		minimumFractionDigits: (n ?? 0) % 1 ? 2 : 0,
		maximumFractionDigits: 2
	});

export const budget = (min: number, max: number) => `${money(min)} – ${money(max)}`;

export const date = (d: Date | string | null) =>
	d
		? new Date(
				(d instanceof Date ? d.toISOString() : d).slice(0, 10) + 'T00:00:00Z'
			).toLocaleDateString('en-GB', {
				day: 'numeric',
				month: 'short',
				year: 'numeric',
				timeZone: 'UTC'
			})
		: '';

export const rating = (r: number | null) => (r == null ? null : r.toFixed(1));

// 'Nimal Perera' -> 'NP'
export const initials = (name: string) =>
	name
		.split(' ')
		.map((w) => w[0])
		.slice(0, 2)
		.join('')
		.toUpperCase();

// plural(1, 'project') -> '1 project', plural(3, 'project') -> '3 projects'
export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
