<script lang="ts">
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-semibold">Payments</h1>

<form method="POST" class="mb-8 max-w-md">
	<fieldset class="fieldset rounded-box border border-base-300 p-4">
		<legend class="fieldset-legend">Make a payment</legend>

		<label class="label" for="assignment">Assignment</label>
		<select id="assignment" name="assignment" class="select w-full" required>
			<option value="" disabled selected>Choose an assignment</option>
		</select>

		<label class="label" for="amount">Amount</label>
		<input
			id="amount"
			name="amount"
			type="number"
			min="0"
			step="0.01"
			class="input w-full"
			required
		/>

		{#if form?.success}
			<p class="text-success">Payment recorded.</p>
		{/if}

		<button class="btn mt-4 btn-primary">Pay</button>
	</fieldset>
</form>

<table class="table">
	<thead>
		<tr><th>Project</th><th>Freelancer</th><th>Amount</th><th>Outstanding</th><th>Status</th></tr>
	</thead>
	<tbody>
		<tr><td colspan="5" class="opacity-60">No payments yet.</td></tr>
	</tbody>
</table>
