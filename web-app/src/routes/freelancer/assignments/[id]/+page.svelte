<script lang="ts">
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const a = $derived(data.assignment);
</script>

<div class="page-header">
	<h1>{a.project}</h1>
	<Status value={a.status} />
</div>

<section class="panel mb-5">
	<dl class="facts">
		<div>
			<dt>Client</dt>
			<dd>{a.client}</dd>
		</div>
		<div>
			<dt>Agreed</dt>
			<dd>{a.amount}</dd>
		</div>
		<div>
			<dt>Received</dt>
			<dd>{a.paid}</dd>
		</div>
		<div>
			<dt>Started</dt>
			<dd>{a.start}</dd>
		</div>
		<div>
			<dt>Due</dt>
			<dd>{a.end}</dd>
		</div>
	</dl>
</section>

<div class="split">
	<section class="panel">
		<header class="panel-header">
			<h2>Payments</h2>
			<div class="actions"><span class="count">{data.payments.length}</span></div>
		</header>
		<table class="table">
			<thead>
				<tr><th>Date</th><th class="num">Amount</th><th>Status</th></tr>
			</thead>
			<tbody>
				{#each data.payments as p (p.id)}
					<tr>
						<td>{p.date}</td>
						<td class="num">{p.amount}</td>
						<td><Status value={p.status} /></td>
					</tr>
				{:else}
					<tr><td colspan="3" class="empty">No payments yet</td></tr>
				{/each}
			</tbody>
		</table>
	</section>

	{#if a.status === 'Active'}
		<form method="POST" action="?/complete" class="panel">
			<header class="panel-header"><h2>Finish the work</h2></header>
			<div class="panel-body">
				<p class="muted mb-4">
					Mark the assignment as completed once you've delivered everything to {a.client}.
				</p>
				<button class="btn btn-primary">Mark as completed</button>
			</div>
		</form>
	{:else if a.status === 'Completed' && !data.reviewed}
		<section class="panel">
			<header class="panel-header"><h2>Finished</h2></header>
			<div class="panel-body">
				<p class="muted mb-4">Tell others what it was like to work with {a.client}.</p>
				<a href="/freelancer/reviews/{data.id}" class="btn btn-primary">Review the client</a>
			</div>
		</section>
	{/if}
</div>
