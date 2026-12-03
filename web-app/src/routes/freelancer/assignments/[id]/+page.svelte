<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-semibold">Assignment #{data.id}</h1>

<form method="POST" action="?/updateProgress" class="mb-8 max-w-md">
	<fieldset class="fieldset rounded-box border border-base-300 p-4">
		<legend class="fieldset-legend">Progress</legend>
		<input
			name="progress"
			type="range"
			min="0"
			max="100"
			step="10"
			value="0"
			class="range range-primary"
		/>

		{#if form?.success}
			<p class="text-success">Progress updated.</p>
		{/if}

		<button class="btn mt-4 btn-primary">Update</button>
	</fieldset>
</form>

<h2 class="mb-2 font-semibold">Milestones</h2>
<p class="opacity-60">No milestones yet.</p>
