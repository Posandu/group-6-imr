<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-semibold">Find freelancers</h1>

<form class="mb-6 flex gap-2">
	<input name="skill" class="input" placeholder="Skill" value={data.skill} required />
	<button class="btn">Search</button>
</form>

<table class="table">
	<thead>
		<tr><th>Name</th><th>Skills</th><th>Hourly rate</th><th>Rating</th></tr>
	</thead>
	<tbody>
		<tr><td colspan="4" class="opacity-60">Search for a skill to see freelancers.</td></tr>
	</tbody>
</table>
