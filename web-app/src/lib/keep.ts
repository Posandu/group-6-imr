import type { SubmitFunction } from '$app/forms';

// edit forms keep what's in them after saving, instead of being reset to empty
export const keep: SubmitFunction =
	() =>
	({ update }) =>
		update({ reset: false });
