<script lang="ts">
	import { enhance } from '$app/forms';
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const p = $derived(data.project);
	const canApply = $derived(data.user?.role === 'freelancer' && p.status === 'Open');
</script>

<div class="page-header">
	<h1>{p.title}</h1>
	<Status value={p.status} />
</div>

<div class={canApply ? 'split' : ''}>
	<section class="panel">
		<dl class="facts">
			<div>
				<dt>Budget</dt>
				<dd>{p.budget}</dd>
			</div>
			<div>
				<dt>Deadline</dt>
				<dd>{p.deadline}</dd>
			</div>
			<div>
				<dt>Area</dt>
				<dd>{p.area}</dd>
			</div>
			<div>
				<dt>Client</dt>
				<dd>{p.client}</dd>
			</div>
			{#if p.service}
				<div>
					<dt>Requested service</dt>
					<dd>
						{p.service.title}
						<span class="sub">
							by <a href="/freelancers/{p.service.freelancerId}" class="link">
								{p.service.freelancer}
							</a>
						</span>
					</dd>
				</div>
			{/if}
		</dl>
		<div class="panel-body">
			<h2>Brief</h2>
			<p class="prose-block">{p.description}</p>
			<h2>Required skills</h2>
			<div class="tags">
				{#each p.skills as s (s.name)}
					<span class="badge badge-soft">{s.name}<span class="opacity-60">· {s.level}</span></span>
				{:else}
					<p class="muted">No skills listed</p>
				{/each}
			</div>
		</div>
	</section>

	{#if canApply}
		<section class="panel">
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
							{#if form?.success}
								<span class="feedback text-success">Proposal sent</span>
							{:else if form?.message}
								<span class="feedback text-error">{form.message}</span>
							{/if}
						</div>
					</fieldset>
				</form>
			{/if}
		</section>
	{/if}
</div>
