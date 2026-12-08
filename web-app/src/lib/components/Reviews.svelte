<script lang="ts">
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
			{#if average}<span class="font-medium">★ {average}</span>{/if}
			<span class="count">{reviews.length}</span>
		</div>
	</header>
	<ul class="panel-body vstack">
		{#each reviews as r (r.id)}
			<li>
				<div class="flex items-baseline gap-2">
					<span class="text-primary" aria-label="{r.rating} out of 5">
						{'★'.repeat(r.rating)}<span class="opacity-25">{'★'.repeat(5 - r.rating)}</span>
					</span>
					<strong class="small">{r.reviewer}</strong>
					<span class="muted small">· {r.project} · {r.date}</span>
				</div>
				{#if r.comment}<p class="mt-1">{r.comment}</p>{/if}
			</li>
		{:else}
			<li class="muted">No reviews yet</li>
		{/each}
	</ul>
</section>
