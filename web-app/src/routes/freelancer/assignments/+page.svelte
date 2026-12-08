<script lang="ts">
	import Rating from '#lib/components/Rating.svelte';
	import Briefcase from '@lucide/svelte/icons/briefcase';
	import Empty from '#lib/components/Empty.svelte';
	import DueBadge from '#lib/components/DueBadge.svelte';
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Assignments &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Assignments</h1>
</div>

<div class="stats">
	<div class="stat">
		<div class="stat-title">Active work</div>
		<div class="stat-value">{data.summary.active}</div>
		<div class="stat-desc">{data.summary.completed} completed</div>
	</div>
	<div class="stat">
		<div class="stat-title">Earned</div>
		<div class="stat-value">{data.summary.earned}</div>
		<div class="stat-desc">after platform fees</div>
	</div>
	<div class="stat">
		<div class="stat-title">Proposals</div>
		<div class="stat-value">{data.summary.pending}</div>
		<div class="stat-desc">pending of {data.summary.sent} sent</div>
	</div>
	<div class="stat">
		<div class="stat-title">Rating</div>
		<div class="stat-value">
			{#if data.summary.rating}<Rating value={data.summary.rating} size={22} />{:else}–{/if}
		</div>
		<div class="stat-desc"><a href="/freelancer/profile" class="link">See reviews</a></div>
	</div>
</div>

<section class="panel">
	<table class="table">
		<thead>
			<tr><th>Project</th><th>Due</th><th>Paid so far</th><th>Status</th></tr>
		</thead>
		<tbody>
			{#each data.assignments as a (a.id)}
				<tr>
					<td>
						<a href="/freelancer/assignments/{a.id}">{a.project}</a>
						<span class="sub">{a.client}</span>
					</td>
					<td>{a.due} <DueBadge days={a.daysLeft} status={a.status} /></td>
					<td>
						<progress class="progress w-32" value={a.paidPercent} max="100"></progress>
						<span class="sub">{a.paidPercent}% of {a.amount}</span>
					</td>
					<td><Status value={a.status} /></td>
				</tr>
			{:else}
				<tr>
					<td colspan="4" class="p-0">
						<Empty
							title="No active work yet"
							text="When a client hires you, the project shows up here."
							icon={Briefcase}
							href="/projects"
							action="Find projects"
						/>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>
