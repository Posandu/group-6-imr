<script lang="ts">
	import Rating from '#lib/components/Rating.svelte';
	import Users from '@lucide/svelte/icons/users';
	import Send from '@lucide/svelte/icons/send';
	import Empty from '#lib/components/Empty.svelte';
	import FreelancerCard from '#lib/components/FreelancerCard.svelte';
	import { initials, plural } from '#lib/format.ts';
	import { enhance } from '$app/forms';
	import DisputePanel from '#lib/components/DisputePanel.svelte';
	import Status from '#lib/components/Status.svelte';
	import Tracker from '#lib/components/Tracker.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const a = $derived(data.assignment);
</script>

<svelte:head><title>{data.title} &gt; AI Freelance</title></svelte:head>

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

{#if data.request}
	<div
		role="status"
		class={[
			'mb-5 alert',
			data.request.declined
				? 'border-yellow-400 bg-yellow-300 text-yellow-950'
				: 'alert-soft alert-info'
		]}
	>
		{#if data.request.declined}
			{data.request.freelancer} declined your request for {data.request.service}. The project stays
			open, so other freelancers can still send proposals.
		{:else}
			You requested {data.request.service} from {data.request.freelancer}. Once they accept, they're
			hired and the work starts.
		{/if}
	</div>
{/if}

{#if a}
	<div class="split mb-5">
		<section class="panel">
			<header class="panel-header">
				<h2>Project tracking</h2>
				<div class="actions"><Status value={a.status} /></div>
			</header>
			<Tracker
				status={a.status}
				paidPercent={a.paidPercent}
				reviewed={a.reviewed}
				paid={a.paid}
				amount={a.amount}
			/>
			<dl class="facts">
				<div>
					<dt>Freelancer</dt>
					<dd><a href="/freelancers/{a.freelancerId}" class="link">{a.freelancer}</a></dd>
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
					<span class="flex-1"></span>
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

		<DisputePanel disputes={data.disputes} />
	</div>
{/if}

<section class="panel">
	<header class="panel-header">
		<h2>Proposals</h2>
		<div class="actions"><span class="count">{data.proposals.length}</span></div>
	</header>
	<div class="panel-body grid gap-4 lg:grid-cols-2">
		{#each data.proposals as p (p.id)}
			<article class="card bg-base-100 card-border">
				<div class="card-body gap-3">
					<div class="flex items-center gap-3">
						<div class="avatar avatar-placeholder">
							<div class="w-10 rounded-full bg-base-300 text-base-content">
								<span class="text-sm font-medium">{initials(p.freelancer)}</span>
							</div>
						</div>
						<div class="min-w-0 flex-1">
							<a href="/freelancers/{p.freelancerId}" class="link font-medium">{p.freelancer}</a>
							<p class="muted small">
								{#if p.rating}<Rating value={p.rating} />{:else}No reviews yet{/if} · sent {p.submitted}
							</p>
						</div>
						{#if !(data.open && p.status === 'Pending')}<Status value={p.status} />{/if}
					</div>
					<p class="small whitespace-pre-line">{p.note}</p>
					<div class="mt-auto flex items-center gap-3 border-t border-base-300 pt-3">
						<div class="flex-1">
							<strong class="tabular-nums">{p.bid}</strong>
							<span class="muted small">· {plural(p.days, 'day')}</span>
						</div>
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
						{/if}
					</div>
				</div>
			</article>
		{:else}
			<div class="col-span-full">
				<Empty
					title="No proposals yet"
					text="Freelancers will see this project in their search. Check back soon."
					icon={Send}
				/>
			</div>
		{/each}
	</div>
</section>

{#if data.open}
	<section class="panel mt-5">
		<header class="panel-header">
			<h2>Suggested freelancers</h2>
		</header>
		<div class="panel-body grid gap-4 md:grid-cols-2 xl:grid-cols-3">
			{#each data.suggested as f (f.id)}
				<FreelancerCard {f} />
			{:else}
				<div class="col-span-full">
					<Empty
						title="No matching freelancers"
						text="Nobody has listed these skills yet."
						icon={Users}
					/>
				</div>
			{/each}
		</div>
	</section>
{/if}
