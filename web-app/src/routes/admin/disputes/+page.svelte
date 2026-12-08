<script lang="ts">
	import ShieldCheck from '@lucide/svelte/icons/shield-check';
	import Empty from '#lib/components/Empty.svelte';
	import { enhance } from '$app/forms';
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Disputes &gt; AI Freelance</title></svelte:head>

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
							<form method="POST" action="?/setStatus" class="flex justify-end gap-1" use:enhance>
								<input type="hidden" name="id" value={x.id} />
								{#if x.status === 'Open'}
									<button name="status" value="Under Review" class="btn btn-sm">Review</button>
								{/if}
								<button
									name="status"
									value="Resolved"
									class="btn btn-primary btn-sm"
									onclick={(e) => !confirm('Mark this dispute as resolved?') && e.preventDefault()}
								>
									Resolve
								</button>
								<button
									name="status"
									value="Rejected"
									class="btn btn-ghost text-error btn-sm"
									onclick={(e) => !confirm('Reject this dispute?') && e.preventDefault()}
								>
									Reject
								</button>
							</form>
						{:else if x.handledBy}
							<span class="muted small">by {x.handledBy}</span>
						{/if}
					</td>
				</tr>
			{:else}
				<tr>
					<td colspan="5" class="p-0">
						<Empty
							title="No disputes"
							text="Nothing needs attention right now."
							icon={ShieldCheck}
						/>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>
