<script lang="ts">
	import Wallet from '@lucide/svelte/icons/wallet';
	import Empty from '#lib/components/Empty.svelte';
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Payments</h1>
</div>

<div class="stats">
	<div class="stat">
		<div class="stat-title">Received</div>
		<div class="stat-value">{data.received}</div>
		<div class="stat-desc">Completed payments</div>
	</div>
	<div class="stat">
		<div class="stat-title">Pending</div>
		<div class="stat-value">{data.pending}</div>
		<div class="stat-desc">Pending or on hold</div>
	</div>
</div>

<section class="panel">
	<header class="panel-header">
		<h2>History</h2>
		<div class="actions"><span class="count">{data.payments.length}</span></div>
	</header>
	<table class="table">
		<thead>
			<tr><th>Project</th><th>Date</th><th class="num">You receive</th><th>Status</th></tr>
		</thead>
		<tbody>
			{#each data.payments as p (p.id)}
				<tr>
					<td>{p.project}</td>
					<td>{p.date}</td>
					<td class="num">{p.amount}<span class="sub">after {p.fee} fee</span></td>
					<td><Status value={p.status} /></td>
				</tr>
			{:else}
				<tr>
					<td colspan="4" class="p-0">
						<Empty
							title="No payments yet"
							text="Payments from clients appear here once you start work."
							icon={Wallet}
						/>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>
