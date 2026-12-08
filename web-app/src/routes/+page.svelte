<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const s = $derived(data.stats);
</script>

<section class="mb-8 max-w-2xl pt-4">
	<h1 class="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
		Hire AI specialists for real projects
	</h1>
	<p class="muted mb-6 text-lg">
		Post a machine learning, NLP or computer vision project, compare proposals from vetted
		freelancers, and pay as the work gets done.
	</p>
	<form action="/projects" class="mb-4 flex gap-2">
		<input
			name="skill"
			class="input flex-1"
			placeholder="Search projects by skill, e.g. PyTorch"
			aria-label="Search projects by skill"
		/>
		<button class="btn btn-primary">Search</button>
	</form>
	<div class="flex flex-wrap gap-2">
		<a href="/register" class="btn">Create an account</a>
		<a href="/projects" class="btn btn-ghost">Browse all projects</a>
	</div>
</section>

<div class="stats mb-8">
	<div class="stat">
		<div class="stat-title">Open projects</div>
		<div class="stat-value">{s.open_projects}</div>
	</div>
	<div class="stat">
		<div class="stat-title">Freelancers</div>
		<div class="stat-value">{s.freelancers}</div>
	</div>
	<div class="stat">
		<div class="stat-title">Projects completed</div>
		<div class="stat-value">{s.completed}</div>
	</div>
	<div class="stat">
		<div class="stat-title">Paid to freelancers</div>
		<div class="stat-value">{s.paid_out}</div>
	</div>
</div>

<div class="vstack">
	<section class="panel">
		<header class="panel-header"><h2>AI areas</h2></header>
		<div class="panel-body grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
			{#each data.categories as c (c.category_id)}
				<a
					href="/projects?category={c.category_id}"
					class="rounded-box border border-base-300 p-4 transition-colors hover:border-primary"
				>
					<strong class="block">{c.category_name}</strong>
					<span class="muted small">
						{c.open} open project{c.open === 1 ? '' : 's'}
					</span>
				</a>
			{/each}
		</div>
	</section>

	<div class="split">
		<section class="panel">
			<header class="panel-header">
				<h2>Latest projects</h2>
				<div class="actions"><a href="/projects" class="small link">See all</a></div>
			</header>
			<table class="table">
				<tbody>
					{#each data.projects as p (p.id)}
						<tr>
							<td><a href="/projects/{p.id}">{p.title}</a><span class="sub">{p.area}</span></td>
							<td class="num">{p.budget}<span class="sub">by {p.deadline}</span></td>
						</tr>
					{:else}
						<tr><td class="empty">No open projects right now</td></tr>
					{/each}
				</tbody>
			</table>
		</section>

		<section class="panel">
			<header class="panel-header"><h2>Top rated freelancers</h2></header>
			<ul class="panel-body vstack">
				{#each data.freelancers as f (f.id)}
					<li>
						<div class="flex items-baseline gap-2">
							<a href="/freelancers/{f.id}" class="link font-medium">{f.name}</a>
							<span class="small">★ {f.rating}</span>
							<span class="muted small ml-auto">{f.rate}</span>
						</div>
						{#if f.bio}<p class="muted small line-clamp-2">{f.bio}</p>{/if}
					</li>
				{/each}
			</ul>
		</section>
	</div>

	<div class="split">
		<section class="panel">
			<header class="panel-header"><h2>For clients</h2></header>
			<ol class="panel-body list-decimal space-y-1 pl-9">
				<li>Post a project with your budget and the AI skills it needs.</li>
				<li>Get proposals and suggested freelancers who match those skills.</li>
				<li>Hire one, pay in parts, and approve the work when it's done.</li>
			</ol>
		</section>
		<section class="panel">
			<header class="panel-header"><h2>For freelancers</h2></header>
			<ol class="panel-body list-decimal space-y-1 pl-9">
				<li>List your AI skills and the services you offer.</li>
				<li>Send proposals on open projects that fit you.</li>
				<li>Get paid as you deliver, and build up your reviews.</li>
			</ol>
		</section>
	</div>
</div>
