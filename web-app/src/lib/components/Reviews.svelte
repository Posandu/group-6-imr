<script lang="ts">
	import Rating from './Rating.svelte';
	import { plural } from '#lib/format.ts';

	type Review = {
		id: number;
		rating: number;
		comment: string | null;
		reviewer: string;
		project: string;
		date: string;
	};
	let { reviews, average }: { reviews: Review[]; average: string | null } = $props();
</script>

<section class="panel">
	<header class="panel-header">
		<h2>Reviews</h2>
		<div class="actions">
			{#if average}<span class="font-medium"><Rating value={average} /></span>{/if}
			<span class="count">{plural(reviews.length, 'review')}</span>
		</div>
	</header>
	<ul class="panel-body vstack">
		{#each reviews as r (r.id)}
			<li>
				<div class="flex items-center justify-between gap-3">
					<span class="font-medium">{r.reviewer}</span>
					<Rating value={r.rating} stars size={13} />
				</div>
				<p class="muted small">{r.project} · {r.date}</p>
				{#if r.comment}<p class="mt-2">{r.comment}</p>{/if}
			</li>
		{:else}
			<li class="muted">No reviews yet</li>
		{/each}
	</ul>
</section>
