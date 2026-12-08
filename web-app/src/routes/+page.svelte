<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Empty from '#lib/components/Empty.svelte';
	import FreelancerCard from '#lib/components/FreelancerCard.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import ServiceCard from '#lib/components/ServiceCard.svelte';
	import { plural } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const s = $derived(data.stats);
</script>

<svelte:head><title>AI Freelance &gt; Hire AI specialists</title></svelte:head>

{#snippet heading(title: string, href: string)}
	<div class="mb-6 flex items-end justify-between gap-4">
		<h2 class="text-2xl font-semibold tracking-tight">{title}</h2>
		<a {href} class="btn btn-ghost btn-sm">See all <ArrowRight size={16} /></a>
	</div>
{/snippet}

<section class="hero rounded-box bg-primary px-6 pt-16 pb-24 text-primary-content">
	<div class="hero-content max-w-3xl flex-col p-0 text-center">
		<h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">
			Hire AI specialists for real projects
		</h1>
		<p class="max-w-xl text-lg opacity-85">
			Post a machine learning, NLP or computer vision project, compare proposals from vetted
			freelancers, and pay as the work gets done.
		</p>

		<form
			action="/projects"
			class="mt-4 flex w-full max-w-xl items-center rounded-full bg-base-100 py-2 pr-2 pl-6 text-base-content shadow-lg"
		>
			<input
				name="skill"
				class="min-w-0 flex-1 bg-transparent outline-none"
				placeholder="Search projects by skill, e.g. PyTorch"
				aria-label="Search projects by skill"
			/>
			<button class="btn btn-circle btn-primary" aria-label="Search"><Search size={18} /></button>
		</form>

		<div class="mt-2 flex flex-wrap justify-center gap-2">
			{#each data.categories.slice(0, 6) as c (c.category_id)}
				<a
					href="/projects?category={c.category_id}"
					class="badge border-primary-content/30 bg-primary-content/10 text-primary-content hover:bg-primary-content/20"
				>
					{c.category_name}
				</a>
			{/each}
		</div>
	</div>
</section>

<div class="relative z-[1] mx-auto -mt-12 mb-16 max-w-4xl px-4">
	<div class="stats w-full stats-vertical border border-base-300 shadow-md sm:stats-horizontal">
		<div class="stat place-items-center">
			<div class="stat-title">Open projects</div>
			<div class="stat-value">{s.open_projects}</div>
		</div>
		<div class="stat place-items-center">
			<div class="stat-title">Freelancers</div>
			<div class="stat-value">{s.freelancers}</div>
		</div>
		<div class="stat place-items-center">
			<div class="stat-title">Paid out</div>
			<div class="stat-value text-primary">{s.paid_out}</div>
			<div class="stat-desc">over {plural(s.completed, 'project')}</div>
		</div>
	</div>
</div>

<div class="grid gap-16">
	<section>
		{@render heading('Latest projects', '/projects')}
		<div class="grid gap-6 md:grid-cols-2">
			{#each data.projects as p (p.id)}
				<ProjectCard {p} />
			{:else}
				<div class="col-span-full"><Empty title="No open projects right now" icon={Search} /></div>
			{/each}
		</div>
	</section>

	<section>
		{@render heading('AI services', '/services')}
		<div class="grid gap-6 md:grid-cols-3">
			{#each data.services as sv (sv.id)}
				<ServiceCard s={sv} />
			{/each}
		</div>
	</section>

	<section>
		{@render heading('Top rated freelancers', '/freelancers')}
		<div class="grid gap-6 md:grid-cols-3">
			{#each data.freelancers as f (f.id)}
				<FreelancerCard {f} />
			{/each}
		</div>
	</section>
</div>

<footer class="mt-20 footer items-center border-t border-base-300 pt-8 sm:footer-horizontal">
	<a href="/" class="brand px-0"><span class="brand-mark">AI</span>AI Freelance</a>
	<nav class="grid-flow-col gap-6 sm:justify-self-end">
		<a href="/projects" class="link link-hover">Projects</a>
		<a href="/services" class="link link-hover">AI services</a>
		<a href="/freelancers" class="link link-hover">Freelancers</a>
	</nav>
</footer>
