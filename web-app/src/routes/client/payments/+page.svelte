<script lang="ts">
	import { paymentMethods } from '#lib/constants.ts';
	import Wallet from '@lucide/svelte/icons/wallet';
	import Empty from '#lib/components/Empty.svelte';
	import { enhance } from '$app/forms';
	import Status from '#lib/components/Status.svelte';
	import { money } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Payments &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Payments</h1>
</div>

<div class="split">
	<section class="panel">
		<header class="panel-header">
			<h2>History</h2>
			<div class="actions"><span class="count">{data.payments.length}</span></div>
		</header>
		<table class="table">
			<thead>
				<tr><th>Project</th><th>Date</th><th class="num">Amount</th><th>Status</th></tr>
			</thead>
			<tbody>
				{#each data.payments as p (p.id)}
					<tr>
						<td>{p.project}<span class="sub">{p.freelancer}</span></td>
						<td>{p.date}</td>
						<td class="num">{p.amount}<span class="sub">{p.outstanding} left</span></td>
						<td><Status value={p.status} /></td>
					</tr>
				{:else}
					<tr>
						<td colspan="4" class="p-0">
							<Empty
								title="No payments yet"
								text="Payments you make to hired freelancers show up here."
								icon={Wallet}
							/>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>

	<form method="POST" class="panel" use:enhance>
		<header class="panel-header"><h2>Make a payment</h2></header>
		<fieldset class="panel-body fieldset">
			<label class="label" for="assignment">Assignment</label>
			<select id="assignment" name="assignment" class="select" required>
				<option value="" disabled selected>Choose an assignment</option>
				{#each data.assignments.filter((a) => a.outstanding > 0) as a (a.id)}
					<option value={a.id}>{a.label} · {money(a.outstanding)} outstanding</option>
				{/each}
			</select>

			<label class="label" for="amount">Amount (Rs.)</label>
			<input id="amount" name="amount" type="number" min="0" step="0.01" class="input" required />

			<label class="label" for="method">Method</label>
			<select id="method" name="method" class="select">
				{#each paymentMethods as m (m)}
					<option>{m}</option>
				{/each}
			</select>

			<div class="form-actions">
				<button class="btn btn-primary">Pay</button>
			</div>
		</fieldset>
	</form>
</div>
