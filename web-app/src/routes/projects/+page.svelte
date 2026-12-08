<script lang="ts">
	import { plural } from '#lib/format.ts';
	import Search from '@lucide/svelte/icons/search';
	import Empty from '#lib/components/Empty.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Open projects &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Open projects</h1>
</div>

<section>
	<header
		class="mb-6 flex flex-wrap items-center gap-3 rounded-box border border-base-300 bg-base-100 p-3 shadow-sm"
	>
		<form class="toolbar">
			<select name="category" class="select w-48" value={data.category}>
				<option value="">All areas</option>
				{#each data.categories as c (c.category_id)}
					<option value={String(c.category_id)}>{c.category_name}</option>
				{/each}
			</select>
			<input
				name="skill"
				class="input w-56"
				placeholder="Skill, e.g. LangChain"
				value={data.skill}
			/>
			<select name="sort" class="select w-44" value={data.sort} aria-label="Sort by">
				<option value="newest">Newest first</option>
				<option value="budget_high">Highest budget</option>
				<option value="budget_low">Lowest budget</option>
				<option value="deadline">Deadline soonest</option>
				<option value="proposals">Most proposals</option>
			</select>
			<button class="btn">Filter</button>
		</form>
		<div class="ml-auto pr-2">
			<span class="count">{plural(data.projects.length, 'project')}</span>
		</div>
	</header>

	<div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
		{#each data.projects as p (p.id)}
			<ProjectCard {p} />
		{:else}
			<div class="col-span-full">
				<Empty
					title="No projects match"
					text="Try another area or skill."
					icon={Search}
					href="/projects"
					action="Clear filters"
				/>
			</div>
		{/each}
	</div>
</section>
