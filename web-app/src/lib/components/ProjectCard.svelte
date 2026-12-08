<script lang="ts">
	import { plural } from '#lib/format.ts';
	import CalendarDays from '@lucide/svelte/icons/calendar-days';
	import Send from '@lucide/svelte/icons/send';

	type Project = {
		id: number;
		title: string;
		summary?: string;
		client?: string;
		area: string;
		budget: string;
		deadline: string;
		proposals: number;
		skills?: string[];
	};
	let { p }: { p: Project } = $props();
	const shown = $derived(p.skills?.slice(0, 2) ?? []);
</script>

<article class="card bg-base-100 transition-shadow card-border hover:shadow-md">
	<div class="card-body gap-3">
		<div class="flex items-center justify-between gap-2">
			<span class="badge truncate badge-soft badge-primary">{p.area}</span>
			<span class="muted small flex shrink-0 items-center gap-1 whitespace-nowrap">
				<Send size={14} />{plural(p.proposals, 'proposal')}
			</span>
		</div>
		<div>
			<h3 class="card-title text-base leading-snug">
				<a href="/projects/{p.id}" class="after:absolute after:inset-0">{p.title}</a>
			</h3>
			{#if p.client}<p class="muted small">{p.client}</p>{/if}
		</div>
		{#if p.summary}<p class="muted small line-clamp-2">{p.summary}</p>{/if}
		{#if shown.length}
			<div class="tags">
				{#each shown as s (s)}<span class="badge badge-ghost badge-sm">{s}</span>{/each}
				{#if p.skills!.length > shown.length}
					<span class="badge badge-ghost badge-sm">+{p.skills!.length - shown.length}</span>
				{/if}
			</div>
		{/if}
		<div class="mt-auto flex items-center justify-between gap-2 border-t border-base-300 pt-3">
			<strong class="tabular-nums">{p.budget}</strong>
			<span class="muted small flex items-center gap-1">
				<CalendarDays size={14} />{p.deadline}
			</span>
		</div>
	</div>
</article>
