<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import Empty from '#lib/components/Empty.svelte';
	import FreelancerCard from '#lib/components/FreelancerCard.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { plural } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const s = $derived(data.stats);
</script>

<section class="pt-4 pb-12">
	<div>
		<h1 class="mb-4 text-4xl font-medium tracking-tight sm:text-5xl">
			Hire AI specialists for real projects
		</h1>
		<p class="muted mb-8 max-w-xl text-lg">
			Post a machine learning, NLP or computer vision project, compare proposals from vetted
			freelancers, and pay as the work gets done.
		</p>
		<form action="/projects" class="join mb-4 w-full max-w-lg">
			<input
				name="skill"
				class="input join-item flex-1"
				placeholder="Search projects by skill, e.g. PyTorch"
				aria-label="Search projects by skill"
			/>
			<button class="btn join-item btn-primary"><Search size={16} />Search</button>
		</form>
		<div class="mb-10 flex flex-wrap gap-2">
			<a href="/register" class="btn btn-primary">Create an account</a>
			<a href="/services" class="btn">Browse AI services</a>
		</div>
		<dl class="flex flex-wrap gap-x-10 gap-y-4">
			<div>
				<dt class="muted small">Open projects</dt>
				<dd class="text-2xl font-medium tabular-nums">{s.open_projects}</dd>
			</div>
			<div>
				<dt class="muted small">Freelancers</dt>
				<dd class="text-2xl font-medium tabular-nums">{s.freelancers}</dd>
			</div>
			<div>
				<dt class="muted small">Paid out over {plural(s.completed, 'project')}</dt>
				<dd class="text-2xl font-medium tabular-nums">{s.paid_out}</dd>
			</div>
		</dl>
	</div>
</section>

<div class="vstack gap-12">
	<section>
		<h2 class="mb-3">Browse by AI area</h2>
		<div class="flex flex-wrap gap-2">
			{#each data.categories as c (c.category_id)}
				<a href="/projects?category={c.category_id}" class="btn btn-sm">
					{c.category_name}
					{#if c.open}<span class="muted tabular-nums">{c.open}</span>{/if}
				</a>
			{/each}
		</div>
	</section>

	<section>
		<div class="mb-3 flex items-baseline justify-between">
			<h2>Latest projects</h2>
			<a href="/projects" class="small link">See all</a>
		</div>
		<div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
			{#each data.projects as p (p.id)}
				<ProjectCard {p} />
			{:else}
				<div class="col-span-full"><Empty title="No open projects right now" icon={Search} /></div>
			{/each}
		</div>
	</section>

	<section>
		<div class="mb-3 flex items-baseline justify-between">
			<h2>Top rated freelancers</h2>
		</div>
		<div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
			{#each data.freelancers as f (f.id)}
				<FreelancerCard {f} />
			{/each}
		</div>
	</section>
</div>

<footer class="muted small mt-16 flex flex-wrap justify-end gap-2 border-t border-base-300 pt-6">
	<span class="flex gap-4">
		<a href="/projects" class="hover:underline">Projects</a>
		<a href="/services" class="hover:underline">AI services</a>
		<a href="/freelancers" class="hover:underline">Freelancers</a>
	</span>
</footer>
