<script lang="ts">
	import Rating from '#lib/components/Rating.svelte';
	import Layers from '@lucide/svelte/icons/layers';
	import Empty from '#lib/components/Empty.svelte';
	import Reviews from '#lib/components/Reviews.svelte';
	import { initials, plural } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const f = $derived(data.freelancer);
</script>

<svelte:head><title>{f.name} &gt; AI Freelance</title></svelte:head>

<section class="hero mb-5 rounded-box bg-base-100 ring-1 ring-base-300">
	<div class="hero-content w-full max-w-none flex-col items-start gap-6 p-6 sm:flex-row lg:p-8">
		<div class="avatar avatar-placeholder">
			<div class="w-20 rounded-full bg-base-300 text-base-content">
				<span class="text-2xl font-medium">{initials(f.name)}</span>
			</div>
		</div>
		<div class="min-w-0 flex-1">
			<h1 class="mb-1">{f.name}</h1>
			<div class="mb-3 flex flex-wrap items-center gap-2">
				{#if f.rating}
					<Rating value={f.rating} stars size={16} />
					<span class="text-sm font-medium tabular-nums">{f.rating}</span>
					<span class="muted small">({plural(f.reviewCount, 'review')})</span>
				{:else}
					<span class="badge badge-ghost">New freelancer</span>
				{/if}
				<span class="muted small">· member since {f.joined}</span>
			</div>
			{#if f.bio}<p class="prose-block muted mb-6">{f.bio}</p>{/if}
			<dl class="flex flex-wrap gap-x-10 gap-y-4">
				<div>
					<dt class="muted small">Rate</dt>
					<dd class="text-lg font-medium tabular-nums">{f.rate}</dd>
				</div>
				<div>
					<dt class="muted small">Experience</dt>
					<dd class="text-lg font-medium">{plural(f.experience, 'yr')}</dd>
				</div>
				<div>
					<dt class="muted small">Completed</dt>
					<dd class="text-lg font-medium tabular-nums">{plural(f.completed, 'project')}</dd>
				</div>
				<div>
					<dt class="muted small">Working on</dt>
					<dd class="text-lg font-medium tabular-nums">{plural(f.active, 'project')}</dd>
				</div>
			</dl>
		</div>
	</div>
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
							<td>{s.title}<span class="sub">{s.category} · {plural(s.days, 'day')}</span></td>
							<td class="num">
								{s.price}
								{#if data.user?.role === 'client'}
									<a href="/client/projects/new?service={s.id}" class="btn ml-3 btn-primary btn-sm">
										Request
									</a>
								{/if}
							</td>
						</tr>
					{:else}
						<tr><td class="p-0"><Empty title="No services listed" icon={Layers} /></td></tr>
					{/each}
				</tbody>
			</table>
		</section>
	</div>

	<Reviews reviews={data.reviews} average={f.rating} />
</div>
