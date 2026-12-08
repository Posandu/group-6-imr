<script lang="ts">
	import { skillLevels } from '#lib/constants.ts';
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const sv = $derived(data.service);

	const groups = $derived(
		Object.entries(
			Object.groupBy(data.skills, (s) => s.category_name) as Record<string, typeof data.skills>
		)
	);
</script>

<svelte:head>
	<title>{sv ? 'Request a service' : 'Post a project'} &gt; AI Freelance</title>
</svelte:head>

<div class="page-header">
	<h1>{sv ? 'Request a service' : 'Post a project'}</h1>
</div>

{#if sv}
	<div class="mb-5 alert alert-soft alert-info">
		<span>
			Requesting <strong>{sv.title}</strong> by
			<a href="/freelancers/{sv.freelancerId}" class="link">{sv.freelancer}</a>
			(from {sv.price}). The project is linked to this service, and {sv.freelancer} can send a proposal
			like anyone else.
		</span>
	</div>
{/if}

<form method="POST" class="panel" use:enhance>
	{#if sv}<input type="hidden" name="service" value={sv.id} />{/if}
	<fieldset class="panel-body fieldset">
		<div class="field-grid">
			<div class="span-2">
				<label class="label" for="title">Title</label>
				<input id="title" name="title" class="input" value={sv?.title ?? ''} required />
			</div>
			<div>
				<label class="label" for="category">AI category</label>
				<select id="category" name="category" class="select" value={sv?.categoryId} required>
					{#each data.categories as c (c.category_id)}
						<option value={c.category_id}>{c.category_name}</option>
					{/each}
				</select>
			</div>
			<div>
				<label class="label" for="deadline">Deadline</label>
				<input
					id="deadline"
					name="deadline"
					type="date"
					class="input"
					value={sv?.deadline ?? ''}
					required
				/>
			</div>
			<div>
				<label class="label" for="budget_min">Min budget (Rs.)</label>
				<input
					id="budget_min"
					name="budget_min"
					type="number"
					min="1"
					step="0.01"
					class="input"
					value={sv?.budgetMin ?? ''}
					required
				/>
			</div>
			<div>
				<label class="label" for="budget_max">Max budget (Rs.)</label>
				<input
					id="budget_max"
					name="budget_max"
					type="number"
					min="1"
					step="0.01"
					class="input"
					value={sv?.budgetMax ?? ''}
					required
				/>
			</div>
			<div class="wide">
				<span class="label">Skills and level</span>
				<div class="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
					{#each groups as [area, skills] (area)}
						<div>
							<p class="muted small mb-1">{area}</p>
							{#each skills as s (s.skill_id)}
								<label class="flex items-center justify-between gap-2 py-0.5 text-sm">
									<span>{s.skill_name}</span>
									<select name="skill_{s.skill_id}" class="select w-36 select-sm" value={s.level}>
										<option value="">Not needed</option>
										<optgroup label="Required">
											{#each skillLevels as l (l)}<option value={l}>{l}</option>{/each}
										</optgroup>
										<optgroup label="Nice to have">
											{#each skillLevels as l (l)}<option value="{l}|optional">{l}</option>{/each}
										</optgroup>
									</select>
								</label>
							{/each}
						</div>
					{/each}
				</div>
			</div>
			<div class="wide">
				<label class="label" for="description">Requirements</label>
				<textarea
					id="description"
					name="description"
					class="textarea"
					rows="8"
					value={sv?.description ?? ''}
					required></textarea>
			</div>
		</div>

		<div class="form-actions">
			<button class="btn btn-primary">{sv ? 'Send request' : 'Post project'}</button>
			<a href="/client/projects" class="btn btn-ghost">Cancel</a>
		</div>
	</fieldset>
</form>
