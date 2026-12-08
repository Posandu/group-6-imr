<script lang="ts">
	import Reviews from '#lib/components/Reviews.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const f = $derived(data.freelancer);
</script>

<div class="page-header">
	<h1>{f.name}</h1>
	{#if f.rating}<span class="badge badge-soft">★ {f.rating}</span>{/if}
</div>

<section class="panel mb-5">
	<dl class="facts">
		<div>
			<dt>Rate</dt>
			<dd>{f.rate}</dd>
		</div>
		<div>
			<dt>Experience</dt>
			<dd>{f.experience} yrs</dd>
		</div>
		<div>
			<dt>Completed</dt>
			<dd>{f.completed} projects</dd>
		</div>
		<div>
			<dt>Working on</dt>
			<dd>{f.active}</dd>
		</div>
		<div>
			<dt>Member since</dt>
			<dd>{f.joined}</dd>
		</div>
	</dl>
	{#if f.bio}<p class="panel-body">{f.bio}</p>{/if}
</section>

<div class="split">
	<div class="vstack">
		<section class="panel">
			<header class="panel-header">
				<h2>Skills</h2>
				<div class="actions"><span class="count">{data.skills.length}</span></div>
			</header>
			<div class="panel-body tags">
				{#each data.skills as s (s.name)}
					<span class="badge badge-soft">{s.name}<span class="opacity-60">· {s.level}</span></span>
				{:else}
					<p class="muted">No skills listed</p>
				{/each}
			</div>
		</section>

		<section class="panel">
			<header class="panel-header">
				<h2>AI services</h2>
				<div class="actions"><span class="count">{data.services.length}</span></div>
			</header>
			<table class="table-plain table">
				<tbody>
					{#each data.services as s (s.id)}
						<tr>
							<td>{s.title}<span class="sub">{s.category} · {s.days} days</span></td>
							<td class="num">{s.price}</td>
						</tr>
					{:else}
						<tr><td class="empty">No services listed</td></tr>
					{/each}
				</tbody>
			</table>
		</section>
	</div>

	<Reviews reviews={data.reviews} average={f.rating} />
</div>
