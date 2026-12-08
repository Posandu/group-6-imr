<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import Empty from '#lib/components/Empty.svelte';
	import FreelancerCard from '#lib/components/FreelancerCard.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const s = $derived(data.stats);
</script>

<section class="hero mb-8 rounded-box bg-base-100 ring-1 ring-base-300">
	<div
		class="hero-content w-full max-w-none flex-col items-start gap-8 px-6 py-12 lg:flex-row lg:items-center lg:px-12"
	>
		<div class="max-w-2xl flex-1">
			<h1 class="mb-3 text-4xl font-medium tracking-tight sm:text-5xl">
				Hire AI specialists for real projects
			</h1>
			<p class="muted mb-6 text-lg">
				Post a machine learning, NLP or computer vision project, compare proposals from vetted
				freelancers, and pay as the work gets done.
			</p>
			<form action="/projects" class="join mb-4 w-full max-w-xl">
				<input
					name="skill"
					class="input join-item flex-1"
					placeholder="Search projects by skill, e.g. PyTorch"
					aria-label="Search projects by skill"
				/>
				<button class="btn join-item btn-primary"><Search size={16} />Search</button>
			</form>
			<div class="flex flex-wrap gap-2">
				<a href="/register" class="btn btn-primary">Create an account</a>
				<a href="/services" class="btn">Browse AI services</a>
			</div>
		</div>

		<div
			class="stats mb-0 w-full shrink-0 stats-vertical sm:stats-horizontal lg:w-auto lg:stats-vertical"
		>
			<div class="stat">
				<div class="stat-title">Open projects</div>
				<div class="stat-value">{s.open_projects}</div>
			</div>
			<div class="stat">
				<div class="stat-title">Freelancers</div>
				<div class="stat-value">{s.freelancers}</div>
			</div>
			<div class="stat">
				<div class="stat-title">Paid to freelancers</div>
				<div class="stat-value text-2xl">{s.paid_out}</div>
				<div class="stat-desc">across {s.completed} completed projects</div>
			</div>
		</div>
	</div>
</section>

<div class="vstack">
	<section>
		<div class="mb-3 flex items-baseline justify-between">
			<h2>AI areas</h2>
		</div>
		<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
			{#each data.categories as c (c.category_id)}
				<a
					href="/projects?category={c.category_id}"
					class="card bg-base-100 transition-colors card-border hover:border-primary"
				>
					<div class="card-body gap-0 p-4">
						<strong>{c.category_name}</strong>
						<span class="muted small">{c.open} open project{c.open === 1 ? '' : 's'}</span>
					</div>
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

	<div class="grid gap-4 md:grid-cols-2">
		<section class="card bg-base-100 card-border">
			<div class="card-body">
				<h2 class="card-title">For clients</h2>
				<ul class="steps steps-vertical">
					<li class="step step-primary">
						Post a project with your budget and the AI skills it needs
					</li>
					<li class="step step-primary">Compare proposals and suggested freelancers</li>
					<li class="step step-primary">Hire, pay in parts, and approve the finished work</li>
				</ul>
			</div>
		</section>
		<section class="card bg-base-100 card-border">
			<div class="card-body">
				<h2 class="card-title">For freelancers</h2>
				<ul class="steps steps-vertical">
					<li class="step step-primary">List your AI skills and the services you offer</li>
					<li class="step step-primary">Send proposals on open projects that fit you</li>
					<li class="step step-primary">Get paid as you deliver and build up your reviews</li>
				</ul>
			</div>
		</section>
	</div>
</div>
