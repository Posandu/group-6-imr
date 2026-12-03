<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<h1 class="text-2xl font-semibold">Project #{data.id}</h1>

<section class="my-6">
	<h2 class="mb-2 font-semibold">Requirements</h2>
	<p class="opacity-60">No requirements listed.</p>
</section>

{#if data.user?.role === 'freelancer'}
	<form method="POST" action="?/submitProposal" class="max-w-md">
		<fieldset class="fieldset rounded-box border border-base-300 p-4">
			<legend class="fieldset-legend">Submit a proposal</legend>

			<label class="label" for="bid">Bid amount</label>
			<input id="bid" name="bid" type="number" min="0" step="0.01" class="input w-full" required />

			<label class="label" for="timeline">Timeline (days)</label>
			<input id="timeline" name="timeline" type="number" min="1" class="input w-full" required />

			<label class="label" for="note">Cover note</label>
			<textarea id="note" name="note" class="textarea w-full" rows="4"></textarea>

			{#if form?.success}
				<p class="text-success">Proposal sent.</p>
			{/if}

			<button class="btn mt-4 btn-primary">Send proposal</button>
		</fieldset>
	</form>
{/if}
