import { loadReview, submitReview } from '#lib/server/reviews.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = loadReview;

export const actions: Actions = { default: submitReview };
