<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1 class="mb-4 text-2xl font-semibold">Users</h1>

<div role="tablist" class="tabs-border mb-4 tabs">
	<a role="tab" href="?" class="tab" class:tab-active={!data.role}>All</a>
	<a role="tab" href="?role=freelancer" class="tab" class:tab-active={data.role === 'freelancer'}>
		Freelancers
	</a>
	<a role="tab" href="?role=client" class="tab" class:tab-active={data.role === 'client'}>
		Clients
	</a>
</div>

<table class="table">
	<thead>
		<tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th></th></tr>
	</thead>
	<tbody>
		<tr><td colspan="5" class="opacity-60">No users.</td></tr>
	</tbody>
</table>
