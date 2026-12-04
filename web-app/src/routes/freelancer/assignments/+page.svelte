<script lang="ts">
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Assignments</h1>
</div>

<section class="panel">
	<table class="table">
		<thead>
			<tr><th>Project</th><th>Due</th><th>Paid so far</th><th>Status</th></tr>
		</thead>
		<tbody>
			{#each data.assignments as a (a.id)}
				<tr>
					<td>
						<a href="/freelancer/assignments/{a.id}">{a.project}</a>
						<span class="sub">{a.client}</span>
					</td>
					<td>{a.due}</td>
					<td>
						<progress class="progress w-32" value={a.paidPercent} max="100"></progress>
						<span class="sub">{a.paidPercent}% of {a.amount}</span>
					</td>
					<td><Status value={a.status} /></td>
				</tr>
			{:else}
				<tr><td colspan="4" class="empty">No assignments yet</td></tr>
			{/each}
		</tbody>
	</table>
</section>
