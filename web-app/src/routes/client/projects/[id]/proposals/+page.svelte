<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-semibold">Proposals for project #{data.id}</h1>

{#if form?.success}
	<div class="mb-4 alert alert-success">Freelancer selected.</div>
{/if}

<table class="table">
	<thead>
		<tr><th>Freelancer</th><th>Bid</th><th>Timeline</th><th>Cover note</th><th></th></tr>
	</thead>
	<tbody>
		<tr><td colspan="5" class="opacity-60">No proposals yet.</td></tr>
	</tbody>
</table>
