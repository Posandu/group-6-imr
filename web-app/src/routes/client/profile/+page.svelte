<script lang="ts">
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-semibold">My profile</h1>

<form method="POST" class="max-w-md">
	<fieldset class="fieldset rounded-box border border-base-300 p-4">
		<legend class="fieldset-legend">Organization</legend>

		<label class="label" for="name">Contact name</label>
		<input id="name" name="name" class="input w-full" />

		<label class="label" for="organization">Organization</label>
		<input id="organization" name="organization" class="input w-full" />

		<label class="label" for="industry">Industry</label>
		<input id="industry" name="industry" class="input w-full" />

		<label class="label" for="phone">Phone</label>
		<input id="phone" name="phone" type="tel" class="input w-full" />

		{#if form?.success}
			<p class="text-success">Saved.</p>
		{/if}

		<button class="btn mt-4 btn-primary">Save</button>
	</fieldset>
</form>
