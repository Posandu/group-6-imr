<script lang="ts">
	import { plural } from '#lib/format.ts';
	import ServiceCard from '#lib/components/ServiceCard.svelte';
	import Empty from '#lib/components/Empty.svelte';
	import Layers from '@lucide/svelte/icons/layers';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>AI services &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>AI services</h1>
</div>

<section>
	<header
		class="mb-6 flex flex-wrap items-center gap-3 rounded-box border border-base-300 bg-base-100 p-3 shadow-sm"
	>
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
		<div class="ml-auto pr-2">
			<span class="count">{plural(data.services.length, 'service')}</span>
		</div>
	</header>

	<div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
		{#each data.services as s (s.id)}
			<ServiceCard {s} request={data.user?.role !== 'freelancer'} />
		{:else}
			<div class="col-span-full">
				<Empty
					title="No services match"
					text="Try another area or search."
					icon={Layers}
					href="/services"
					action="Clear filters"
				/>
			</div>
		{/each}
	</div>
</section>
