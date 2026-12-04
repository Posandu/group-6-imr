<script lang="ts">
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>My projects</h1>
	<a href="/client/projects/new" class="btn btn-primary">Post a project</a>
</div>

<section class="panel">
	<table class="table">
		<thead>
			<tr><th>Project</th><th class="num">Budget</th><th>Deadline</th><th>Status</th><th></th></tr>
		</thead>
		<tbody>
			{#each data.projects as p (p.id)}
				<tr>
					<td><a href="/projects/{p.id}">{p.title}</a></td>
					<td class="num">{p.budget}</td>
					<td>{p.deadline}</td>
					<td><Status value={p.status} /></td>
					<td class="num">
						<a href="/client/projects/{p.id}/proposals" class="btn btn-sm">
							{p.proposals} proposal{p.proposals === 1 ? '' : 's'}
						</a>
					</td>
				</tr>
			{:else}
				<tr><td colspan="5" class="empty">You haven't posted any projects</td></tr>
			{/each}
		</tbody>
	</table>
</section>
