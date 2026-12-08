<script lang="ts">
	import Tag from '@lucide/svelte/icons/tag';
	import Empty from '#lib/components/Empty.svelte';
	import { enhance } from '$app/forms';
	import { keep } from '#lib/keep.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Skills &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Skills and categories</h1>
</div>

<div class="vstack">
	<section class="panel">
		<header class="panel-header">
			<h2>AI skills</h2>
			<div class="actions"><span class="count">{data.skills.length}</span></div>
		</header>
		<table class="table">
			<thead>
				<tr><th>Skill</th><th>Category</th><th class="num">Freelancers</th></tr>
			</thead>
			<tbody>
				{#each data.skills as s (s.skill_id)}
					<tr>
						<td>
							<form method="POST" class="flex items-center gap-1" use:enhance={keep}>
								<input type="hidden" name="id" value={s.skill_id} />
								<input
									name="name"
									value={s.skill_name}
									class="input flex-1 input-ghost input-sm"
									aria-label="Skill name"
									required
								/>
								<button formaction="?/updateSkill" class="btn btn-ghost btn-sm">Save</button>
								<button
									formaction="?/deleteSkill"
									onclick={(e) =>
										!confirm(`Delete the skill ${s.skill_name}?`) && e.preventDefault()}
									formnovalidate
									class="btn btn-ghost text-error btn-sm"
								>
									Delete
								</button>
							</form>
						</td>
						<td>{s.category}</td>
						<td class="num">{s.freelancers}</td>
					</tr>
				{:else}
					<tr><td colspan="3" class="p-0"><Empty title="No skills yet" icon={Tag} /></td></tr>
				{/each}
			</tbody>
		</table>
		<form method="POST" action="?/addSkill" class="panel-footer toolbar" use:enhance>
			<input name="name" class="input w-72" placeholder="New skill" required />
			<select name="category" class="select w-48" required>
				{#each data.categories as c (c.category_id)}
					<option value={c.category_id}>{c.category_name}</option>
				{/each}
			</select>
			<button class="btn">Add skill</button>
		</form>
	</section>

	<section class="panel">
		<header class="panel-header">
			<h2>Categories</h2>
			<div class="actions"><span class="count">{data.categories.length}</span></div>
		</header>
		<table class="table">
			<tbody>
				{#each data.categories as c (c.category_id)}
					<tr>
						<td>
							<form method="POST" class="flex items-center gap-1" use:enhance={keep}>
								<input type="hidden" name="id" value={c.category_id} />
								<input
									name="name"
									value={c.category_name}
									class="input flex-1 input-ghost input-sm"
									aria-label="Category name"
									required
								/>
								<button formaction="?/updateCategory" class="btn btn-ghost btn-sm">Save</button>
								<button
									formaction="?/deleteCategory"
									onclick={(e) =>
										!confirm(`Delete the category ${c.category_name}?`) && e.preventDefault()}
									formnovalidate
									class="btn btn-ghost text-error btn-sm"
								>
									Delete
								</button>
							</form>
							{#if c.description}<span class="sub">{c.description}</span>{/if}
							{#if c.managed_by}<span class="sub">Managed by {c.managed_by}</span>{/if}
						</td>
						<td class="num">{c.skills}<span class="sub">skills</span></td>
					</tr>
				{:else}
					<tr><td colspan="2" class="p-0"><Empty title="No categories yet" icon={Tag} /></td></tr>
				{/each}
			</tbody>
		</table>
		<form method="POST" action="?/addCategory" class="panel-footer toolbar" use:enhance>
			<input name="name" class="input w-72" placeholder="New category" required />
			<input name="description" class="input flex-1" placeholder="Description (optional)" />
			<button class="btn">Add</button>
		</form>
	</section>
</div>
