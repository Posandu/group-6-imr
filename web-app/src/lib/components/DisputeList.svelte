<script lang="ts">
	import Scale from '@lucide/svelte/icons/scale';
	import Empty from './Empty.svelte';
	import Status from './Status.svelte';

	type Dispute = {
		id: number;
		reason: string;
		status: string;
		project: string;
		href: string;
		raisedBy: string;
		handledBy: string | null;
		raised: string;
		resolved: string;
	};
	let { disputes }: { disputes: Dispute[] } = $props();
	const open = $derived(disputes.filter((d) => d.status === 'Open' || d.status === 'Under Review'));
</script>

<div class="page-header">
	<h1>Disputes</h1>
</div>

<div class="stats">
	<div class="stat">
		<div class="stat-title">Open</div>
		<div class="stat-value">{open.length}</div>
		<div class="stat-desc">Open or under review</div>
	</div>
	<div class="stat">
		<div class="stat-title">Closed</div>
		<div class="stat-value">{disputes.length - open.length}</div>
		<div class="stat-desc">Resolved or rejected</div>
	</div>
</div>

<section class="panel">
	<table class="table">
		<thead>
			<tr><th>Project</th><th>Reason</th><th>Raised</th><th>Status</th></tr>
		</thead>
		<tbody>
			{#each disputes as d (d.id)}
				<tr>
					<td><a href={d.href} class="link-hover">{d.project}</a></td>
					<td class="max-w-md">{d.reason}<span class="sub">Raised by {d.raisedBy}</span></td>
					<td>{d.raised}</td>
					<td>
						<Status value={d.status} />
						{#if d.handledBy}<span class="sub">
								by {d.handledBy}{#if d.resolved}, {d.resolved}{/if}
							</span>{/if}
					</td>
				</tr>
			{:else}
				<tr>
					<td colspan="4" class="p-0">
						<Empty
							title="No disputes"
							text="Disputes you or the other side raise on your work show up here."
							icon={Scale}
						/>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>
