<script lang="ts">
	import { plural } from '#lib/format.ts';
	import Users from '@lucide/svelte/icons/users';
	import Empty from '#lib/components/Empty.svelte';
	import FreelancerCard from '#lib/components/FreelancerCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Freelancers &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Freelancers</h1>
</div>

<section>
	<header
		class="mb-6 flex flex-wrap items-center gap-3 rounded-box border border-base-300 bg-base-100 p-3 shadow-sm"
	>
		<form class="toolbar">
			<input name="skill" class="input w-64" placeholder="Skill, e.g. OCR" value={data.skill} />
			<button class="btn">Search</button>
		</form>
		<div class="ml-auto pr-2">
			<span class="count">{plural(data.freelancers.length, 'freelancer')}</span>
		</div>
	</header>
	<div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
		{#each data.freelancers as f (f.id)}
			<FreelancerCard {f} />
		{:else}
			<div class="col-span-full">
				<Empty
					title="No freelancers match"
					text="Try another skill, or clear the filter."
					icon={Users}
					href="/freelancers"
					action="Clear filter"
				/>
			</div>
		{/each}
	</div>
</section>
