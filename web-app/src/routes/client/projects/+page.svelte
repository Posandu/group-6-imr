<script lang="ts">
	import { plural } from '#lib/format.ts';
	import FolderPlus from '@lucide/svelte/icons/folder-plus';
	import Empty from '#lib/components/Empty.svelte';
	import Status from '#lib/components/Status.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>My projects &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>My projects</h1>
	<a href="/client/projects/new" class="btn btn-primary">Post a project</a>
</div>

<div class="stats">
	<div class="stat">
		<div class="stat-title">Projects</div>
		<div class="stat-value">{data.summary.projects_posted}</div>
		<div class="stat-desc">{data.summary.completed_projects} completed</div>
	</div>
	<div class="stat">
		<div class="stat-title">Open</div>
		<div class="stat-value">{data.summary.open_projects}</div>
	</div>
	<div class="stat">
		<div class="stat-title">In progress</div>
		<div class="stat-value">{data.summary.in_progress_projects}</div>
	</div>
	<div class="stat">
		<div class="stat-title">Spent</div>
		<div class="stat-value">{data.summary.total_spent}</div>
		<div class="stat-desc"><a href="/client/payments" class="link">See payments</a></div>
	</div>
</div>

<section class="panel">
	<table class="table">
		<thead>
			<tr><th>Project</th><th class="num">Budget</th><th>Deadline</th><th>Status</th><th></th></tr>
		</thead>
		<tbody>
			{#each data.projects as p (p.id)}
				<tr>
					<td><a href="/client/projects/{p.id}/proposals" class="link-hover">{p.title}</a></td>
					<td class="num">{p.budget}</td>
					<td>{p.deadline}</td>
					<td><Status value={p.status} /></td>
					<td class="num">
						<a href="/client/projects/{p.id}/proposals" class="small link link-primary">
							{plural(p.proposals, 'proposal')}
						</a>
					</td>
				</tr>
			{:else}
				<tr>
					<td colspan="5" class="p-0">
						<Empty
							title="No projects yet"
							text="Post your first AI project and freelancers can start sending proposals."
							icon={FolderPlus}
							href="/client/projects/new"
							action="Post a project"
						/>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>
