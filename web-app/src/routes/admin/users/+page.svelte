<script lang="ts">
	import { plural } from '#lib/format.ts';
	import Users from '@lucide/svelte/icons/users';
	import Empty from '#lib/components/Empty.svelte';
	import { enhance } from '$app/forms';
	import Pager from '#lib/components/Pager.svelte';
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Users &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Users</h1>
</div>

<div class="stats">
	<div class="stat">
		<div class="stat-title">Users</div>
		<div class="stat-value">{data.summary.users}</div>
		<div class="stat-desc">{data.summary.suspended} suspended</div>
	</div>
	<div class="stat">
		<div class="stat-title">Open disputes</div>
		<div class="stat-value">{data.summary.open_disputes}</div>
		<div class="stat-desc"><a href="/admin/disputes" class="link">Review disputes</a></div>
	</div>
	<div class="stat">
		<div class="stat-title">Pending payments</div>
		<div class="stat-value">{data.summary.pending_payments}</div>
		<div class="stat-desc">
			<a href="/admin/payments?status=Pending" class="link">See payments</a>
		</div>
	</div>
	<div class="stat">
		<div class="stat-title">Open projects</div>
		<div class="stat-value">{data.summary.open_projects}</div>
		<div class="stat-desc"><a href="/admin/projects?status=Open" class="link">See projects</a></div>
	</div>
</div>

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
			<a role="tab" href="?role=staff" class="tab" class:tab-active={data.role === 'staff'}>
				Staff
			</a>
		</div>
		<div class="actions">
			<form class="toolbar">
				{#if data.role}<input type="hidden" name="role" value={data.role} />{/if}
				<input
					name="q"
					value={data.q}
					class="input w-52 input-sm"
					placeholder="Search name or email"
					aria-label="Search users"
				/>
			</form>
			<span class="count">{plural(data.total, 'user')}</span>
		</div>
	</header>
	<table class="table">
		<thead>
			<tr><th>User</th><th>Role</th><th>Joined</th><th>Status</th><th></th></tr>
		</thead>
		<tbody>
			{#each data.users as u (u.id)}
				<tr>
					<td>{u.name}<span class="sub">{u.email}</span></td>
					<td>
						<span class="capitalize">{u.role}</span>
						{#if u.staff}<span class="sub">{u.staff}</span>{/if}
					</td>
					<td>{u.joined}</td>
					<td><Status value={u.status} /></td>
					<td>
						<form method="POST" class="flex justify-end gap-1" use:enhance>
							<input type="hidden" name="id" value={u.id} />
							{#if u.status === 'Active'}
								<button
									formaction="?/suspend"
									class="btn btn-ghost btn-xs"
									onclick={(e) =>
										!confirm(`Suspend ${u.name}? They won\'t be able to log in.`) &&
										e.preventDefault()}
								>
									Suspend
								</button>
							{:else}
								<button formaction="?/activate" class="btn btn-ghost btn-xs">Activate</button>
							{/if}
							<button
								formaction="?/delete"
								class="btn btn-ghost text-error btn-xs"
								onclick={(e) =>
									!confirm(`Delete ${u.name}? This cannot be undone.`) && e.preventDefault()}
							>
								Delete
							</button>
						</form>
					</td>
				</tr>
			{:else}
				<tr>
					<td colspan="5" class="p-0">
						<Empty
							title="No users found"
							text="Try a different name, email or role."
							icon={Users}
						/>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
	<Pager current={data.page} pages={data.pages} />
</section>
