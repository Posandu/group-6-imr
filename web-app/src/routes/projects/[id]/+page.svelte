<script lang="ts">
	import { enhance } from '$app/forms';
	import Layers from '@lucide/svelte/icons/layers';
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const p = $derived(data.project);
	const canApply = $derived(data.user?.role === 'freelancer' && p.status === 'Open');
</script>

<svelte:head><title>{p.title} &gt; AI Freelance</title></svelte:head>

<section class="hero mb-5 rounded-box bg-base-100 ring-1 ring-base-300">
	<div class="hero-content w-full max-w-none flex-col items-start gap-6 p-6 lg:p-8">
		<div class="flex flex-wrap items-center gap-2">
			<span class="muted small truncate">{p.area}</span>
			<Status value={p.status} />
		</div>
		<div>
			<h1 class="mb-2">{p.title}</h1>
			<p class="muted">Posted by {p.client} on {p.posted}</p>
		</div>
		<div class="flex w-full flex-wrap items-end gap-x-10 gap-y-4">
			<div>
				<p class="muted small">Budget</p>
				<p class="text-xl font-medium tabular-nums">{p.budget}</p>
			</div>
			<div>
				<p class="muted small">Deadline</p>
				<p class="text-xl font-medium">{p.deadline}</p>
			</div>
			<div>
				<p class="muted small">Proposals</p>
				<p class="text-xl font-medium tabular-nums">{p.proposals}</p>
			</div>
			{#if canApply && !data.alreadyApplied}
				<a href="#proposal" class="btn ml-auto btn-primary">Send a proposal</a>
			{:else if !data.user && p.status === 'Open'}
				<a href="/login" class="btn ml-auto btn-primary">Log in to apply</a>
			{/if}
		</div>
	</div>
</section>

{#if p.service}
	<div role="alert" class="mb-5 alert alert-soft alert-info">
		<Layers size={18} />
		<span>
			Requested from the service <strong>{p.service.title}</strong> by
			<a href="/freelancers/{p.service.freelancerId}" class="link">{p.service.freelancer}</a>
		</span>
	</div>
{/if}

<div class={canApply ? 'split' : ''}>
	<section class="panel">
		<div class="panel-body">
			<h2>Brief</h2>
			<p class="prose-block">{p.description}</p>
			<h2>Skills</h2>
			<div class="tags">
				{#each p.skills as s (s.name)}
					<span class="badge" class:badge-soft={s.mandatory} class:badge-ghost={!s.mandatory}>
						{s.name}<span class="opacity-60">· {s.level}{s.mandatory ? '' : ', nice to have'}</span>
					</span>
				{:else}
					<p class="muted">No skills listed</p>
				{/each}
			</div>
		</div>
	</section>

	{#if canApply}
		<section id="proposal" class="panel scroll-mt-6">
			<header class="panel-header"><h2>Send a proposal</h2></header>
			{#if data.alreadyApplied}
				<p class="panel-body muted">You have already sent a proposal for this project.</p>
			{:else}
				<form method="POST" action="?/submitProposal" use:enhance>
					<fieldset class="panel-body fieldset">
						<div class="field-row">
							<div>
								<label class="label" for="bid">Bid (Rs.)</label>
								<input
									id="bid"
									name="bid"
									type="number"
									min="0"
									step="0.01"
									class="input"
									required
								/>
							</div>
							<div>
								<label class="label" for="timeline">Days</label>
								<input id="timeline" name="timeline" type="number" min="1" class="input" required />
							</div>
						</div>

						<label class="label" for="note">Cover note</label>
						<textarea id="note" name="note" class="textarea" rows="5" required></textarea>

						<div class="form-actions">
							<button class="btn btn-primary">Send proposal</button>
						</div>
					</fieldset>
				</form>
			{/if}
		</section>
	{/if}
</div>
