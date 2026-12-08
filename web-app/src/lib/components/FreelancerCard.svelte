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
	const shown = $derived(f.skills?.slice(0, 5) ?? []);
</script>

<article class="card bg-base-100 transition-shadow card-border hover:shadow-md">
	<div class="card-body gap-3">
		<div class="flex items-center gap-3">
			<div class="avatar avatar-placeholder">
				<div class="w-11 rounded-full bg-primary/10 text-primary">
					<span class="font-medium">{initials(f.name)}</span>
				</div>
			</div>
			<div class="min-w-0 flex-1">
				<h3 class="truncate font-medium">
					<a href="/freelancers/{f.id}" class="after:absolute after:inset-0">{f.name}</a>
				</h3>
				<p class="muted small">{plural(f.experience ?? 0, 'yr')} experience</p>
			</div>
			{#if f.rating}
				<span class="text-sm font-medium"><Rating value={f.rating} /></span>
			{:else}
				<span class="muted small">New</span>
			{/if}
		</div>
		{#if f.bio}<p class="muted small line-clamp-2">{f.bio}</p>{/if}
		{#if shown.length}
			<div class="tags">
				{#each shown as s (s)}<span class="badge badge-ghost badge-sm">{s}</span>{/each}
				{#if f.skills!.length > shown.length}
					<span class="badge badge-ghost badge-sm">+{f.skills!.length - shown.length}</span>
				{/if}
			</div>
		{/if}
		<div class="mt-auto flex items-center justify-between gap-2 border-t border-base-300 pt-3">
			<strong class="tabular-nums">{f.rate}</strong>
			{#if f.note}<span class="muted small">{f.note}</span>{/if}
		</div>
	</div>
</article>
