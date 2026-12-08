<script lang="ts">
	import Rating from '#lib/components/Rating.svelte';
	import Layers from '@lucide/svelte/icons/layers';
	import Empty from '#lib/components/Empty.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const s = $derived(data.stats);
	const lists = $derived([
		{ title: 'Top freelancers', note: 'by amount earned', rows: data.topFreelancers },
		{ title: 'Top clients', note: 'by amount paid', rows: data.topClients },
		{ title: 'Popular AI areas', note: 'by projects posted', rows: data.popularAreas }
	]);
</script>

<div class="page-header">
	<h1>Reports</h1>
</div>

<div class="stats">
	<div class="stat">
		<div class="stat-title">Revenue</div>
		<div class="stat-value">{s.revenue}</div>
		<div class="stat-desc">Fees from {s.payments} completed payments</div>
	</div>
	<div class="stat">
		<div class="stat-title">Projects</div>
		<div class="stat-value">{s.projects}</div>
		<div class="stat-desc">{s.openProjects} open for proposals</div>
	</div>
	<div class="stat">
		<div class="stat-title">Freelancers</div>
		<div class="stat-value">{s.freelancers}</div>
		<div class="stat-desc">{s.activeFreelancers} on active work</div>
	</div>
	<div class="stat">
		<div class="stat-title">Clients</div>
		<div class="stat-value">{s.clients}</div>
		<div class="stat-desc">From {s.countries} countries</div>
	</div>
</div>

<div class="vstack">
	<div class="split">
		<section class="panel">
			<header class="panel-header">
				<h2>Revenue by month</h2>
				<p>Platform fees</p>
			</header>
			<div class="panel-body">
				<div class="bars">
					{#each data.revenue as m (m.label)}
						<div class="bar" class:current={m.current}>
							<span class="value">{m.value}</span>
							<span class="fill" style="height: {m.share * 160}px"></span>
							<span class="label">{m.label}</span>
						</div>
					{/each}
				</div>
			</div>
		</section>

		<section class="panel">
			<header class="panel-header"><h2>Projects by status</h2></header>
			<ul class="panel-body ranked">
				{#each data.byStatus as r (r.label)}
					<li>
						<span>
							{r.label}
							{#if r.rating}<span class="muted small ml-1">
									<Rating value={r.rating} size={12} />
								</span>{/if}
						</span><span class="value">{r.value}</span>
						<span class="track"><span style="width: {r.share * 100}%"></span></span>
					</li>
				{/each}
			</ul>
		</section>
	</div>

	<div class="grid gap-5 lg:grid-cols-3">
		{#each lists as list (list.title)}
			<section class="panel">
				<header class="panel-header">
					<h2>{list.title}</h2>
					<p>{list.note}</p>
				</header>
				<ul class="panel-body ranked">
					{#each list.rows as r (r.label)}
						<li>
							<span>
								{r.label}
								{#if r.rating}<span class="muted small ml-1">
										<Rating value={r.rating} size={12} />
									</span>{/if}
							</span><span class="value">{r.value}</span>
							<span class="track"><span style="width: {r.share * 100}%"></span></span>
						</li>
					{:else}
						<li class="muted">No data yet</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>

	<section class="panel">
		<header class="panel-header">
			<h2>AI services</h2>
			<p>orders and revenue per listed service</p>
		</header>
		<table class="table">
			<thead>
				<tr>
					<th>Service</th>
					<th>Freelancer</th>
					<th class="num">Price</th>
					<th class="num">Ordered</th>
					<th class="num">Completed</th>
					<th class="num">Revenue</th>
				</tr>
			</thead>
			<tbody>
				{#each data.services as sv (sv.id)}
					<tr>
						<td>{sv.title}<span class="sub">{sv.category}</span></td>
						<td>{sv.freelancer}</td>
						<td class="num">{sv.price}</td>
						<td class="num">{sv.ordered}</td>
						<td class="num">{sv.completed}</td>
						<td class="num">{sv.revenue}<span class="sub">{sv.fees} fees</span></td>
					</tr>
				{:else}
					<tr>
						<td colspan="6" class="p-0"><Empty title="No services listed" icon={Layers} /></td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>
</div>
