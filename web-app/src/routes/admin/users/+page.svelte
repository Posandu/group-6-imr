<script lang="ts">
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Users</h1>
</div>

{#if form?.message}
	<div class="mb-5 alert alert-soft alert-error">{form.message}</div>
{/if}

<section class="panel">
	<header class="panel-header">
		<div role="tablist" class="tabs-border tabs">
			<a role="tab" href="?" class="tab" class:tab-active={!data.role}>All</a>
			<a
				role="tab"
				href="?role=freelancer"
				class="tab"
				class:tab-active={data.role === 'freelancer'}
			>
				Freelancers
			</a>
			<a role="tab" href="?role=client" class="tab" class:tab-active={data.role === 'client'}>
				Clients
			</a>
		</div>
		<div class="actions"><span class="count">{data.users.length} users</span></div>
	</header>
	<table class="table">
		<thead>
			<tr><th>User</th><th>Role</th><th>Joined</th><th>Status</th><th></th></tr>
		</thead>
		<tbody>
			{#each data.users as u (u.id)}
				<tr>
					<td>{u.name}<span class="sub">{u.email}</span></td>
					<td class="capitalize">{u.role}</td>
					<td>{u.joined}</td>
					<td><Status value={u.status} /></td>
					<td>
						<form method="POST" class="flex justify-end gap-1">
							<input type="hidden" name="id" value={u.id} />
							{#if u.status === 'Active'}
								<button formaction="?/suspend" class="btn btn-sm">Suspend</button>
							{:else}
								<button formaction="?/activate" class="btn btn-sm">Activate</button>
							{/if}
							<button formaction="?/delete" class="btn btn-ghost text-error btn-sm">Delete</button>
						</form>
					</td>
				</tr>
			{:else}
				<tr><td colspan="5" class="empty">No users</td></tr>
			{/each}
		</tbody>
	</table>
</section>
