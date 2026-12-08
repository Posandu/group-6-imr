<script lang="ts">
	import { enhance } from '$app/forms';
	import DisputePanel from '#lib/components/DisputePanel.svelte';
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const a = $derived(data.assignment);
</script>

<div class="page-header">
	<h1>{data.title}</h1>
	<Status value={data.status} />
	{#if data.open}
		<form method="POST" action="?/cancel" class="ml-auto" use:enhance>
			<button
				class="btn btn-ghost text-error"
				onclick={(e) =>
					!confirm('Cancel this project? Pending proposals will be rejected.') &&
					e.preventDefault()}
			>
				Cancel project
			</button>
		</form>
	{/if}
	{#if data.reviewAssignment}
		<a href="/client/reviews/{data.reviewAssignment}" class="btn ml-auto btn-primary">
			Review the freelancer
		</a>
	{/if}
</div>

{#if form?.success}
	<div class="mb-5 alert alert-soft alert-success">Freelancer hired</div>
{:else if form?.message}
	<div class="mb-5 alert alert-soft alert-error">{form.message}</div>
{/if}

{#if a}
	<div class="split mb-5">
		<section class="panel">
			<header class="panel-header">
				<h2>Assignment</h2>
				<div class="actions"><Status value={a.status} /></div>
			</header>
			<dl class="facts">
				<div>
					<dt>Freelancer</dt>
					<dd><a href="/freelancers/{a.freelancerId}" class="link">{a.freelancer}</a></dd>
				</div>
				<div>
					<dt>Agreed</dt>
					<dd>{a.amount}</dd>
				</div>
				<div>
					<dt>Paid</dt>
					<dd>{a.paid}</dd>
				</div>
				<div>
					<dt>Outstanding</dt>
					<dd>{a.outstanding}</dd>
				</div>
				<div>
					<dt>Due</dt>
					<dd>{a.due}</dd>
				</div>
			</dl>
			{#if a.status === 'Active'}
				<form method="POST" action="?/approve" class="panel-footer toolbar" use:enhance>
					<span class="muted small flex-1">Happy with the delivered work?</span>
					<a href="/client/payments" class="btn">Make a payment</a>
					<button
						class="btn btn-primary"
						onclick={(e) =>
							!confirm('Approve the work and complete this assignment?') && e.preventDefault()}
					>
						Approve & complete
					</button>
				</form>
			{/if}
		</section>

		<DisputePanel
			disputes={data.disputes}
			sent={form?.disputeSent}
			message={form?.disputeMessage}
		/>
	</div>
{/if}

<section class="panel">
	<header class="panel-header">
		<h2>Proposals</h2>
		<div class="actions"><span class="count">{data.proposals.length}</span></div>
	</header>
	<table class="table">
		<thead>
			<tr><th>Freelancer</th><th>Cover note</th><th class="num">Bid</th><th></th></tr>
		</thead>
		<tbody>
			{#each data.proposals as p (p.id)}
				<tr>
					<td class="whitespace-nowrap">
						<a href="/freelancers/{p.freelancerId}" class="link">{p.freelancer}</a>
						<span class="sub">{p.rating ? `★ ${p.rating}` : 'No reviews yet'}</span>
					</td>
					<td class="max-w-sm">{p.note}</td>
					<td class="num">{p.bid}<span class="sub">{p.days} days</span></td>
					<td class="num">
						{#if data.open && p.status === 'Pending'}
							<form method="POST" action="?/select" use:enhance>
								<input type="hidden" name="proposal" value={p.id} />
								<button
									class="btn btn-primary btn-sm"
									onclick={(e) =>
										!confirm(`Hire ${p.freelancer} for ${p.bid}?`) && e.preventDefault()}
								>
									Hire
								</button>
							</form>
						{:else}
							<Status value={p.status} />
						{/if}
					</td>
				</tr>
			{:else}
				<tr><td colspan="4" class="empty">No proposals yet</td></tr>
			{/each}
		</tbody>
	</table>
</section>

{#if data.open}
	<section class="panel mt-5">
		<header class="panel-header">
			<h2>Suggested freelancers</h2>
			<p>matching the required skills</p>
		</header>
		<table class="table">
			<thead>
				<tr><th>Freelancer</th><th class="num">Skills matched</th><th class="num">Rate</th></tr>
			</thead>
			<tbody>
				{#each data.suggested as f (f.id)}
					<tr>
						<td>
							<a href="/freelancers/{f.id}" class="link">{f.name}</a>
							<span class="sub">
								{f.experience} yrs · {f.rating ? `★ ${f.rating}` : 'No reviews yet'}
							</span>
						</td>
						<td class="num">{f.matched}</td>
						<td class="num">{f.rate}</td>
					</tr>
				{:else}
					<tr><td colspan="3" class="empty">No freelancers with these skills</td></tr>
				{/each}
			</tbody>
		</table>
	</section>
{/if}
