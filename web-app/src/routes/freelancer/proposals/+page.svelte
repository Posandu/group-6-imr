<script lang="ts">
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Proposals</h1>
	<a href="/projects" class="btn btn-primary">Find projects</a>
</div>

<section class="panel">
	<table class="table">
		<thead>
			<tr><th>Project</th><th class="num">Bid</th><th>Sent</th><th>Status</th></tr>
		</thead>
		<tbody>
			{#each data.proposals as p (p.id)}
				<tr>
					<td><a href="/projects/{p.projectId}">{p.project}</a></td>
					<td class="num">{p.bid}<span class="sub">{p.days} days</span></td>
					<td>{p.submitted}</td>
					<td><Status value={p.status} /></td>
				</tr>
			{:else}
				<tr><td colspan="4" class="empty">You haven't sent any proposals yet</td></tr>
			{/each}
		</tbody>
	</table>
</section>
