<script lang="ts">
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Proposals</h1>
	{#if data.reviewAssignment}
		<a href="/client/reviews/{data.reviewAssignment}" class="btn btn-primary">
			Review the freelancer
		</a>
	{/if}
</div>

{#if form?.success}
	<div class="mb-5 alert alert-soft alert-success">Freelancer selected</div>
{:else if form?.message}
	<div class="mb-5 alert alert-soft alert-error">{form.message}</div>
{/if}

<section class="panel">
	<header class="panel-header">
		<h2><a href="/projects/{data.id}" class="link">{data.title}</a></h2>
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
						{p.freelancer}
						<span class="sub">{p.rating ? `★ ${p.rating}` : 'No reviews yet'}</span>
					</td>
					<td class="max-w-sm">{p.note}</td>
					<td class="num">{p.bid}<span class="sub">{p.days} days</span></td>
					<td class="num">
						{#if data.open && p.status === 'Pending'}
							<form method="POST" action="?/select">
								<input type="hidden" name="proposal" value={p.id} />
								<button class="btn btn-primary btn-sm">Hire</button>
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
							{f.name}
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
