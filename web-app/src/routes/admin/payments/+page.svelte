<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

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
		<div class="stat-value">{data.payments.length}</div>
		<div class="stat-desc">
			{data.payments.filter((p) => p.status !== 'Completed').length} need attention
		</div>
	</div>
</div>

<section class="panel">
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
						<form method="POST" action="?/setStatus">
							<input type="hidden" name="id" value={p.id} />
							<select
								name="status"
								class="select w-32 select-sm"
								value={p.status}
								onchange={(e) => e.currentTarget.form?.requestSubmit()}
							>
								<option>Pending</option>
								<option>Completed</option>
								<option>Failed</option>
								<option>Refunded</option>
							</select>
						</form>
					</td>
				</tr>
			{:else}
				<tr><td colspan="5" class="empty">No payments</td></tr>
			{/each}
		</tbody>
	</table>
</section>
