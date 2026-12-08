<script lang="ts">
	import Wallet from '@lucide/svelte/icons/wallet';
	import Empty from '#lib/components/Empty.svelte';
	import DisputePanel from '#lib/components/DisputePanel.svelte';
	import DueBadge from '#lib/components/DueBadge.svelte';
	import Status from '#lib/components/Status.svelte';
	import Tracker from '#lib/components/Tracker.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const a = $derived(data.assignment);
</script>

<svelte:head><title>{a.project} &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>{a.project}</h1>
	<Status value={a.status} />
	{#if a.status === 'Completed' && !data.reviewed}
		<a href="/freelancer/reviews/{data.id}" class="btn ml-auto btn-primary">Review the client</a>
	{/if}
</div>

<section class="panel mb-5">
	<header class="panel-header"><h2>Project tracking</h2></header>
	<Tracker
		status={a.status}
		paidPercent={a.paidPercent}
		reviewed={data.reviewed}
		paid={a.paid}
		amount={a.amount}
	/>
	<dl class="facts">
		<div>
			<dt>Client</dt>
			<dd>{a.client}</dd>
		</div>
		<div>
			<dt>Started</dt>
			<dd>{a.start}</dd>
		</div>
		<div>
			<dt>Due</dt>
			<dd>{a.end} <DueBadge days={a.daysLeft} status={a.status} /></dd>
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
					<tr><td colspan="3" class="p-0"><Empty title="No payments yet" icon={Wallet} /></td></tr>
				{/each}
			</tbody>
		</table>
	</section>

	<DisputePanel disputes={data.disputes} />
</div>
