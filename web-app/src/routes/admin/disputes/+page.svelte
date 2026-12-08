<script lang="ts">
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Disputes</h1>
</div>

<section class="panel">
	<table class="table">
		<thead>
			<tr><th>Project</th><th>Raised by</th><th>Reason</th><th>Status</th><th></th></tr>
		</thead>
		<tbody>
			{#each data.disputes as x (x.id)}
				<tr>
					<td>{x.project}<span class="sub">Opened {x.opened}</span></td>
					<td class="whitespace-nowrap">
						{x.raisedBy}<span class="sub">against {x.against}</span>
					</td>
					<td class="max-w-xs">{x.reason}</td>
					<td>
						<Status value={x.status} />
						{#if x.resolved}<span class="sub">{x.resolved}</span>{/if}
					</td>
					<td class="num">
						{#if x.status === 'Open' || x.status === 'Under Review'}
							<form method="POST" action="?/resolve">
								<input type="hidden" name="id" value={x.id} />
								<button class="btn btn-primary btn-sm">Resolve</button>
							</form>
						{/if}
					</td>
				</tr>
			{:else}
				<tr><td colspan="5" class="empty">No disputes</td></tr>
			{/each}
		</tbody>
	</table>
</section>
