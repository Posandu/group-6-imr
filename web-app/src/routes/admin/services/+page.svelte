<script lang="ts">
	import Layers from '@lucide/svelte/icons/layers';
	import { enhance } from '$app/forms';
	import Empty from '#lib/components/Empty.svelte';
	import Pager from '#lib/components/Pager.svelte';
	import { plural } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>AI services &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>AI services</h1>
</div>

<section class="panel">
	<header class="panel-header">
		<form class="toolbar">
			<input
				name="q"
				value={data.q}
				class="input w-64"
				placeholder="Search service or freelancer"
				aria-label="Search services"
			/>
			<select name="state" class="select w-36" value={data.state} aria-label="State">
				<option value="">All</option>
				<option value="active">Shown</option>
				<option value="hidden">Hidden</option>
			</select>
			<button class="btn">Filter</button>
		</form>
	</header>
	<table class="table">
		<thead>
			<tr>
				<th>Service</th><th>Freelancer</th><th class="num">Price</th><th class="num">Requests</th>
				<th></th>
			</tr>
		</thead>
		<tbody>
			{#each data.services as s (s.id)}
				<tr class:opacity-60={!s.active}>
					<td>{s.title}<span class="sub">{s.area} · {plural(s.days, 'day')}</span></td>
					<td><a href="/freelancers/{s.freelancerId}" class="link">{s.freelancer}</a></td>
					<td class="num">{s.price}</td>
					<td class="num">{s.orders}</td>
					<td class="num">
						<form method="POST" action="?/toggle" use:enhance>
							<input type="hidden" name="id" value={s.id} />
							<input type="hidden" name="active" value={s.active ? '0' : '1'} />
							{#if s.active}
								<button
									class="btn btn-ghost text-error btn-sm"
									onclick={(e) =>
										!confirm(`Hide ${s.title} from the catalog?`) && e.preventDefault()}
								>
									Hide
								</button>
							{:else}
								<button class="btn btn-sm">Show</button>
							{/if}
						</form>
					</td>
				</tr>
			{:else}
				<tr>
					<td colspan="5" class="p-0">
						<Empty title="No services found" text="Try a different search." icon={Layers} />
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
	<Pager current={data.page} pages={data.pages} />
</section>
