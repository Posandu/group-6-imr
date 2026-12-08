<script lang="ts">
	import Send from '@lucide/svelte/icons/send';
	import Search from '@lucide/svelte/icons/search';
	import Empty from '#lib/components/Empty.svelte';
	import Pager from '#lib/components/Pager.svelte';
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Projects &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Projects and proposals</h1>
</div>

<div class="vstack">
	<section class="panel">
		<header class="panel-header">
			<h2>Projects</h2>
			<form class="actions">
				<input
					name="q"
					value={data.q}
					class="input w-56"
					placeholder="Search title or client"
					aria-label="Search projects"
				/>
				<select name="status" class="select w-44" value={data.status} aria-label="Status">
					<option value="">Any status</option>
					{#each data.statuses as s (s)}
						<option value={s}>{s}</option>
					{/each}
				</select>
				<button class="btn">Filter</button>
			</form>
		</header>
		<table class="table">
			<thead>
				<tr>
					<th>Project</th><th class="num">Budget</th><th class="num">Proposals</th><th>Status</th>
				</tr>
			</thead>
			<tbody>
				{#each data.projects as p (p.id)}
					<tr>
						<td><a href="/projects/{p.id}">{p.title}</a><span class="sub">{p.client}</span></td>
						<td class="num">{p.budget}</td>
						<td class="num">{p.proposals}</td>
						<td><Status value={p.status} /></td>
					</tr>
				{:else}
					<tr>
						<td colspan="4" class="p-0">
							<Empty
								title="No projects match"
								text="Try a different search or status."
								icon={Search}
							/>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
		<Pager current={data.page} pages={data.pages} />
	</section>

	<section class="panel">
		<header class="panel-header">
			<h2>Proposals</h2>
			<div class="actions"><span class="count">{data.proposalCount}</span></div>
		</header>
		<table class="table">
			<thead>
				<tr><th>Freelancer</th><th>Project</th><th class="num">Bid</th><th>Status</th></tr>
			</thead>
			<tbody>
				{#each data.proposals as p (p.id)}
					<tr>
						<td>{p.freelancer}</td>
						<td>{p.project}</td>
						<td class="num">{p.bid}</td>
						<td><Status value={p.status} /></td>
					</tr>
				{:else}
					<tr><td colspan="4" class="p-0"><Empty title="No proposals" icon={Send} /></td></tr>
				{/each}
			</tbody>
		</table>
		<Pager current={data.ppage} pages={data.ppages} param="ppage" />
	</section>
</div>
