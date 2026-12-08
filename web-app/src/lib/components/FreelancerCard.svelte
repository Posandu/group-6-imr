<script lang="ts">
	import Rating from './Rating.svelte';
	import { initials, plural } from '#lib/format.ts';

	type Freelancer = {
		id: number;
		name: string;
		bio?: string | null;
		experience: number | null;
		rate: string;
		rating: string | null;
		skills?: string[];
		note?: string;
	};
	let { f }: { f: Freelancer } = $props();
	const shown = $derived(f.skills?.slice(0, 3) ?? []);
</script>

<article
	class="card border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-md"
>
	<div class="card-body gap-4">
		<div class="flex items-center gap-3">
			<div class="avatar avatar-placeholder">
				<div class="w-12 rounded-full bg-primary/10 text-primary">
					<span class="font-semibold">{initials(f.name)}</span>
				</div>
			</div>
			<div class="min-w-0 flex-1">
				<h3 class="card-title truncate text-lg">
					<a href="/freelancers/{f.id}" class="after:absolute after:inset-0">{f.name}</a>
				</h3>
				<p class="muted small">{plural(f.experience ?? 0, 'yr')} experience</p>
			</div>
			{#if f.rating}
				<span class="badge badge-ghost font-semibold"><Rating value={f.rating} /></span>
			{:else}
				<span class="badge badge-ghost">New</span>
			{/if}
		</div>

		{#if f.bio}<p class="muted line-clamp-2 text-sm">{f.bio}</p>{/if}

		{#if shown.length}
			<div class="flex flex-wrap gap-1.5">
				{#each shown as s (s)}<span class="badge badge-ghost badge-sm">{s}</span>{/each}
				{#if f.skills!.length > shown.length}
					<span class="badge badge-ghost badge-sm">+{f.skills!.length - shown.length}</span>
				{/if}
			</div>
		{/if}

		<div
			class="-mx-6 mt-auto -mb-6 flex items-center justify-between gap-2 rounded-b-box bg-base-200 px-6 py-4"
		>
			<div>
				<p class="muted text-xs">Rate</p>
				<p class="font-semibold tabular-nums">{f.rate}</p>
			</div>
			{#if f.note}<span class="muted text-sm">{f.note}</span>{/if}
		</div>
	</div>
</article>
