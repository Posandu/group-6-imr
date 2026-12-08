<script lang="ts">
	import { paymentStatuses } from '#lib/constants.ts';
	import Wallet from '@lucide/svelte/icons/wallet';
	import Empty from '#lib/components/Empty.svelte';
	import { enhance } from '$app/forms';
	import { keep } from '#lib/keep.ts';
	import Pager from '#lib/components/Pager.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Payments &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Payments</h1>
</div>

<div class="stats">
	<div class="stat">
		<div class="stat-title">Platform fees collected</div>
		<div class="stat-value">{data.fees}</div>
		<div class="stat-desc">10% of completed payments</div>
	</div>
	<div class="stat">
		<div class="stat-title">Payments</div>
		<div class="stat-value">{data.count}</div>
		<div class="stat-desc">{data.attention} pending or failed</div>
	</div>
</div>

<section class="panel">
	<header class="panel-header">
		<form class="toolbar">
			<input
				name="q"
				value={data.q}
				class="input w-64"
				placeholder="Search project, client or freelancer"
				aria-label="Search payments"
			/>
			<select name="status" class="select w-40" value={data.status} aria-label="Status">
				<option value="">Any status</option>
				{#each paymentStatuses as st (st)}
					<option>{st}</option>
				{/each}
			</select>
			<button class="btn">Filter</button>
		</form>
	</header>
	<table class="table">
		<thead>
			<tr>
				<th>Project</th><th>Freelancer</th><th>Date</th><th class="num">Amount</th><th>Status</th>
			</tr>
		</thead>
		<tbody>
			{#each data.payments as p (p.id)}
				<tr>
					<td>{p.project}<span class="sub">{p.client}</span></td>
					<td>{p.freelancer}</td>
					<td>{p.date}</td>
					<td class="num">{p.amount}<span class="sub">{p.method} · fee {p.fee}</span></td>
					<td>
						<form method="POST" action="?/setStatus" use:enhance={keep}>
							<input type="hidden" name="id" value={p.id} />
							<select
								name="status"
								class="select w-32 select-sm"
								value={p.status}
								onchange={(e) => e.currentTarget.form?.requestSubmit()}
							>
								{#each paymentStatuses as st (st)}<option>{st}</option>{/each}
							</select>
						</form>
					</td>
				</tr>
			{:else}
				<tr>
					<td colspan="5" class="p-0">
						<Empty
							title="No payments found"
							text="Try a different search or status."
							icon={Wallet}
						/>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
	<Pager current={data.page} pages={data.pages} />
</section>
