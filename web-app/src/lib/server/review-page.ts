import { error, fail, type RequestEvent } from '@sveltejs/kit';
import { addReview, getReviewTarget } from './controllers/reviews.ts';

// shared by the client and freelancer review pages
export async function loadReview({ params, locals }: RequestEvent) {
	const target = await getReviewTarget(Number(params.assignmentId), locals.user!.id);
	if (!target) error(404, 'Nothing to review here');
	return {
		project: target.project_title,
		reviewee: target.reviewee_name,
		reviewed: target.reviewed > 0
	};
}

export async function submitReview({ request, params, locals }: RequestEvent) {
	const form = await request.formData();
	const rating = Number(form.get('rating'));
	if (!(rating >= 1 && rating <= 5)) return fail(400, { message: 'Pick a rating' });

	const assignmentId = Number(params.assignmentId);
	const target = await getReviewTarget(assignmentId, locals.user!.id);
	if (!target) error(404, 'Nothing to review here');
	if (target.reviewed) return fail(400, { message: 'You already reviewed this' });

	await addReview(assignmentId, locals.user!.id, rating, String(form.get('comment') ?? '').trim());
	return { toast: 'Thanks for the review' };
}
