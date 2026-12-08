<script lang="ts">
	import Rating from './Rating.svelte';
	import { plural } from '#lib/format.ts';

	type Service = {
		id: number;
		title: string;
		description?: string | null;
		category: string;
		price: string;
		days: number;
		freelancerId: number;
		freelancer: string;
		rating: string | null;
	};
	let { s, request = false }: { s: Service; request?: boolean } = $props();
</script>

<article
	class="card border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-md"
>
	<div class="card-body gap-4">
		<span class="badge self-start badge-soft badge-primary">{s.category}</span>
		<div>
			<h3 class="card-title text-lg leading-snug">{s.title}</h3>
			<p class="muted small mt-1">
				by <a href="/freelancers/{s.freelancerId}" class="link link-hover">{s.freelancer}</a>
				{#if s.rating}<Rating value={s.rating} size={13} />{/if}
			</p>
		</div>
		{#if s.description}<p class="muted line-clamp-2 text-sm">{s.description}</p>{/if}

		<div
			class="-mx-6 mt-auto -mb-6 flex items-center justify-between gap-2 rounded-b-box bg-base-200 px-6 py-4"
		>
			<div>
				<p class="muted text-xs">From</p>
				<p class="font-semibold tabular-nums">
					{s.price} <span class="muted text-sm font-normal">· {plural(s.days, 'day')}</span>
				</p>
			</div>
			{#if request}
				<a href="/client/projects/new?service={s.id}" class="btn btn-primary btn-sm">Request</a>
			{/if}
		</div>
	</div>
</article>
