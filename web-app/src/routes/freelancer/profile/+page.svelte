<script lang="ts">
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-semibold">My profile</h1>

<form method="POST" action="?/save" class="mb-8 max-w-md">
	<fieldset class="fieldset rounded-box border border-base-300 p-4">
		<legend class="fieldset-legend">Details</legend>

		<label class="label" for="bio">Bio</label>
		<textarea id="bio" name="bio" class="textarea w-full" rows="4"></textarea>

		<label class="label" for="rate">Hourly rate</label>
		<input id="rate" name="rate" type="number" min="0" step="0.01" class="input w-full" />

		{#if form?.success}
			<p class="text-success">Saved.</p>
		{/if}

		<button class="btn mt-4 btn-primary">Save</button>
	</fieldset>
</form>

<div class="grid gap-8 md:grid-cols-2">
	<section>
		<h2 class="mb-2 font-semibold">Skills</h2>
		<p class="mb-3 opacity-60">No skills added.</p>
		<form method="POST" action="?/addSkill" class="flex gap-2">
			<input name="skill" class="input" placeholder="e.g. PyTorch" required />
			<button class="btn">Add</button>
		</form>
	</section>

	<section>
		<h2 class="mb-2 font-semibold">AI services</h2>
		<p class="mb-3 opacity-60">No services added.</p>
		<form method="POST" action="?/addService" class="flex gap-2">
			<input name="service" class="input" placeholder="e.g. Chatbot development" required />
			<button class="btn">Add</button>
		</form>
	</section>
</div>
