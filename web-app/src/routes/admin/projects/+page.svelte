<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-semibold">Projects and proposals</h1>

<form class="mb-6 flex gap-2">
	<select name="status" class="select" value={data.status}>
		<option value="">Any status</option>
		<option>Open</option>
		<option>Assigned</option>
		<option>In progress</option>
		<option>Completed</option>
	</select>
	<button class="btn">Filter</button>
</form>

<h2 class="mb-2 font-semibold">Projects</h2>
<table class="table mb-8">
	<thead>
		<tr><th>Title</th><th>Client</th><th>Budget</th><th>Proposals</th><th>Status</th></tr>
	</thead>
	<tbody>
		<tr><td colspan="5" class="opacity-60">No projects.</td></tr>
	</tbody>
</table>

<h2 class="mb-2 font-semibold">Proposals</h2>
<table class="table">
	<thead>
		<tr><th>Project</th><th>Freelancer</th><th>Bid</th><th>Status</th></tr>
	</thead>
	<tbody>
		<tr><td colspan="4" class="opacity-60">No proposals.</td></tr>
	</tbody>
</table>
