<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import Empty from '#lib/components/Empty.svelte';
	import FreelancerCard from '#lib/components/FreelancerCard.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import Rating from '#lib/components/Rating.svelte';
	import { plural } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const s = $derived(data.stats);
</script>

{#snippet heading(title: string, href: string, label: string)}
	<div class="mb-4 flex items-baseline justify-between">
		<h2>{title}</h2>
		<a {href} class="small link link-primary">{label}</a>
	</div>
{/snippet}

<section class="mx-auto max-w-3xl pt-8 pb-16 text-center">
	<h1 class="mb-4 text-4xl font-medium tracking-tight sm:text-5xl">
		Hire AI specialists for real projects
	</h1>
	<p class="muted mx-auto mb-8 max-w-xl text-lg">
		Post a machine learning, NLP or computer vision project, compare proposals from vetted
		freelancers, and pay as the work gets done.
	</p>

	<form action="/projects" class="join mx-auto mb-4 w-full max-w-xl">
		<input
			name="skill"
			class="input join-item flex-1 input-lg"
			placeholder="Search projects by skill, e.g. PyTorch"
			aria-label="Search projects by skill"
		/>
		<button class="btn join-item btn-lg btn-primary"><Search size={18} />Search</button>
	</form>

	<div class="flex flex-wrap justify-center gap-2">
		{#each data.categories as c (c.category_id)}
			<a href="/projects?category={c.category_id}" class="btn btn-sm">
				{c.category_name}
				{#if c.open}<span class="muted tabular-nums">{c.open}</span>{/if}
			</a>
		{/each}
	</div>

	<dl class="mt-12 grid grid-cols-3 divide-x divide-base-300 border-y border-base-300 py-5">
		<div class="flex flex-col-reverse">
			<dt class="muted small">Open projects</dt>
			<dd class="text-2xl font-medium tabular-nums">{s.open_projects}</dd>
		</div>
		<div class="flex flex-col-reverse">
			<dt class="muted small">Freelancers</dt>
			<dd class="text-2xl font-medium tabular-nums">{s.freelancers}</dd>
		</div>
		<div class="flex flex-col-reverse">
			<dt class="muted small">Paid out over {plural(s.completed, 'project')}</dt>
			<dd class="text-2xl font-medium tabular-nums">{s.paid_out}</dd>
		</div>
	</dl>
</section>

<div class="vstack gap-14">
	<section>
		{@render heading('Latest projects', '/projects', 'See all projects')}
		<div class="grid gap-4 md:grid-cols-2">
			{#each data.projects as p (p.id)}
				<ProjectCard {p} />
			{:else}
				<div class="col-span-full"><Empty title="No open projects right now" icon={Search} /></div>
			{/each}
		</div>
	</section>

	<section>
		{@render heading('AI services', '/services', 'See all services')}
		<div class="grid gap-4 md:grid-cols-3">
			{#each data.services as sv (sv.id)}
				<article class="card bg-base-100 card-border">
					<div class="card-body gap-2">
						<span class="muted small">{sv.category}</span>
						<h3 class="font-medium">{sv.title}</h3>
						{#if sv.description}<p class="muted small line-clamp-2">{sv.description}</p>{/if}
						<p class="small">
							by <a href="/freelancers/{sv.freelancerId}" class="link">{sv.freelancer}</a>
							{#if sv.rating}<span class="muted">·</span>
								<Rating value={sv.rating} size={13} />{/if}
						</p>
						<div class="mt-auto flex items-center justify-between border-t border-base-300 pt-3">
							<strong class="tabular-nums">{sv.price}</strong>
							<span class="muted small">{sv.days}</span>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section>
		{@render heading('Top rated freelancers', '/freelancers', 'See all freelancers')}
		<div class="grid gap-4 md:grid-cols-3">
			{#each data.freelancers as f (f.id)}
				<FreelancerCard {f} />
			{/each}
		</div>
	</section>
</div>

<footer class="muted small mt-16 flex flex-wrap justify-end gap-4 border-t border-base-300 pt-6">
	<a href="/projects" class="hover:underline">Projects</a>
	<a href="/services" class="hover:underline">AI services</a>
	<a href="/freelancers" class="hover:underline">Freelancers</a>
</footer>
