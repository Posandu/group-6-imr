<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>AI services</h1>
</div>

<section class="panel">
	<header class="panel-header">
		<form class="toolbar">
			<select name="category" class="select w-48" value={data.category} aria-label="Area">
				<option value="">All areas</option>
				{#each data.categories as c (c.category_id)}
					<option value={String(c.category_id)}>{c.category_name}</option>
				{/each}
			</select>
			<input
				name="q"
				class="input w-56"
				placeholder="Search, e.g. chatbot"
				value={data.q}
				aria-label="Search services"
			/>
			<button class="btn">Filter</button>
		</form>
		<div class="actions"><span class="count">{data.services.length} services</span></div>
	</header>

	<div class="panel-body grid gap-4 md:grid-cols-2 xl:grid-cols-3">
		{#each data.services as s (s.id)}
			<article class="flex flex-col rounded-box border border-base-300 p-4">
				<span class="muted small">{s.category}</span>
				<h3 class="mb-1 font-semibold">{s.title}</h3>
				{#if s.description}<p class="muted small mb-3 line-clamp-3">{s.description}</p>{/if}
				<p class="small mb-3">
					by <a href="/freelancers/{s.freelancerId}" class="link">{s.freelancer}</a>
					{#if s.rating}<span class="muted">· ★ {s.rating}</span>{/if}
				</p>
				<div class="mt-auto flex items-center justify-between gap-2">
					<span>
						<strong>{s.price}</strong>
						<span class="muted small">· {s.days} days</span>
					</span>
					<a href="/client/projects/new?service={s.id}" class="btn btn-primary btn-sm">Request</a>
				</div>
			</article>
		{:else}
			<p class="muted">No services match these filters</p>
		{/each}
	</div>
</section>
