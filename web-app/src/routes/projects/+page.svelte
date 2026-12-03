<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-semibold">Open projects</h1>

<form class="mb-6 flex gap-2">
	<select name="category" class="select" value={data.category}>
		<option value="">All areas</option>
		<option>ML</option>
		<option>NLP</option>
		<option>CV</option>
	</select>
	<input name="skill" class="input" placeholder="Skill" value={data.skill} />
	<button class="btn">Filter</button>
</form>

<table class="table">
	<thead>
		<tr><th>Title</th><th>Area</th><th>Budget</th><th>Deadline</th></tr>
	</thead>
	<tbody>
		<tr><td colspan="4" class="opacity-60">No open projects.</td></tr>
	</tbody>
</table>
