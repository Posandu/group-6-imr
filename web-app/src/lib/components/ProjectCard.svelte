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
	const shown = $derived(p.skills?.slice(0, 3) ?? []);
</script>

<article
	class="card border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-md"
>
	<div class="card-body gap-4">
		<div class="flex items-center justify-between gap-2">
			<span class="badge truncate badge-soft badge-primary">{p.area}</span>
			<span class="muted small flex shrink-0 items-center gap-1">
				<Send size={14} />{plural(p.proposals, 'proposal')}
			</span>
		</div>

		<div>
			<h3 class="card-title text-lg leading-snug">
				<a href="/projects/{p.id}" class="after:absolute after:inset-0">{p.title}</a>
			</h3>
			{#if p.client}<p class="muted small mt-1">{p.client}</p>{/if}
		</div>

		{#if p.summary}<p class="muted line-clamp-2 text-sm">{p.summary}</p>{/if}

		{#if shown.length}
			<div class="flex flex-wrap gap-1.5">
				{#each shown as s (s)}<span class="badge badge-ghost badge-sm">{s}</span>{/each}
				{#if p.skills!.length > shown.length}
					<span class="badge badge-ghost badge-sm">+{p.skills!.length - shown.length}</span>
				{/if}
			</div>
		{/if}

		<div
			class="-mx-6 mt-auto -mb-6 flex items-center justify-between gap-2 rounded-b-box bg-base-200 px-6 py-4"
		>
			<div>
				<p class="muted text-xs">Budget</p>
				<p class="font-semibold tabular-nums">{p.budget}</p>
			</div>
			<div class="text-right">
				<p class="muted text-xs">Deadline</p>
				<p class="flex items-center gap-1 text-sm font-medium">
					<CalendarDays size={14} />{p.deadline}
				</p>
			</div>
		</div>
	</div>
</article>
