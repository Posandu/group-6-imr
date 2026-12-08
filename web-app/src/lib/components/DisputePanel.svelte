<script lang="ts">
	import { enhance } from '$app/forms';
	import Status from './Status.svelte';

	type Dispute = { id: number; reason: string; status: string; raisedBy: string };
	let {
		disputes,
		message = '',
		sent = false
	}: { disputes: Dispute[]; message?: string; sent?: boolean } = $props();

	const open = $derived(disputes.some((d) => d.status === 'Open' || d.status === 'Under Review'));
</script>

<section class="panel">
	<header class="panel-header">
		<h2>Disputes</h2>
		<div class="actions"><span class="count">{disputes.length}</span></div>
	</header>
	{#if disputes.length}
		<table class="table-plain table">
			<tbody>
				{#each disputes as d (d.id)}
					<tr>
						<td>{d.reason}<span class="sub">Raised by {d.raisedBy}</span></td>
						<td class="num"><Status value={d.status} /></td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
	{#if open}
		<p class="panel-body muted">An admin is looking into the open dispute.</p>
	{:else}
		<form method="POST" action="?/dispute" class="panel-body fieldset" use:enhance>
			<label class="label" for="reason">Something wrong? Tell the admins what happened</label>
			<textarea id="reason" name="reason" class="textarea" rows="3" required></textarea>
			<div class="form-actions">
				<button class="btn">Raise a dispute</button>
				{#if sent}
					<span class="feedback text-success">Dispute raised</span>
				{:else if message}
					<span class="feedback text-error">{message}</span>
				{/if}
			</div>
		</form>
	{/if}
</section>
