<script lang="ts">
	import { plural } from '#lib/format.ts';
	import Send from '@lucide/svelte/icons/send';
	import Empty from '#lib/components/Empty.svelte';
	import Status from '#lib/components/Status.svelte';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Proposals &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Proposals</h1>
	<a href="/projects" class="btn btn-primary">Find projects</a>
</div>

{#if data.requests.length}
	<section class="panel mb-5">
		<header class="panel-header">
			<h2>Service requests</h2>
			<p>Clients who asked for one of your services</p>
			<div class="actions"><span class="count">{data.requests.length}</span></div>
		</header>
		<table class="table">
			<thead>
				<tr>
					<th>Project</th><th>Service</th><th class="num">Price</th><th>Deadline</th><th></th>
				</tr>
			</thead>
			<tbody>
				{#each data.requests as r (r.projectId)}
					<tr>
						<td>
							<a href="/projects/{r.projectId}">{r.project}</a><span class="sub">{r.client}</span>
						</td>
						<td>{r.service}</td>
						<td class="num">{r.price}<span class="sub">{plural(r.days, 'day')}</span></td>
						<td>{r.deadline}</td>
						<td>
							<form method="POST" action="?/answer" class="flex justify-end gap-1" use:enhance>
								<input type="hidden" name="project" value={r.projectId} />
								<button
									name="answer"
									value="decline"
									class="btn btn-ghost btn-sm"
									onclick={(e) =>
										!confirm(`Decline the request for ${r.project}?`) && e.preventDefault()}
								>
									Decline
								</button>
								<button name="answer" value="accept" class="btn btn-primary btn-sm">Accept</button>
							</form>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
{/if}

<section class="panel">
	<table class="table">
		<thead>
			<tr><th>Project</th><th class="num">Bid</th><th>Sent</th><th>Status</th><th></th></tr>
		</thead>
		<tbody>
			{#each data.proposals as p (p.id)}
				<tr>
					<td><a href="/projects/{p.projectId}">{p.project}</a></td>
					<td class="num">{p.bid}<span class="sub">{plural(p.days, 'day')}</span></td>
					<td>{p.submitted}</td>
					<td><Status value={p.status} /></td>
					<td class="num">
						{#if p.status === 'Pending'}
							<form method="POST" action="?/withdraw" use:enhance>
								<input type="hidden" name="id" value={p.id} />
								<button
									class="btn btn-ghost btn-sm"
									onclick={(e) =>
										!confirm(`Withdraw your proposal for ${p.project}?`) && e.preventDefault()}
								>
									Withdraw
								</button>
							</form>
						{/if}
					</td>
				</tr>
			{:else}
				<tr>
					<td colspan="5" class="p-0">
						<Empty
							title="No proposals yet"
							text="Find an open AI project that fits your skills and send your first proposal."
							icon={Send}
							href="/projects"
							action="Browse projects"
						/>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>
