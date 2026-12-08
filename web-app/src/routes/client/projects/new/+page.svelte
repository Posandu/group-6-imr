<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Post a project</h1>
</div>

<form method="POST" class="panel">
	<header class="panel-header"><h2>Project details</h2></header>
	<fieldset class="panel-body fieldset">
		<div class="field-grid">
			<div class="span-2">
				<label class="label" for="title">Title</label>
				<input id="title" name="title" class="input" required />
			</div>
			<div>
				<label class="label" for="category">AI category</label>
				<select id="category" name="category" class="select" required>
					{#each data.categories as c (c.category_id)}
						<option value={c.category_id}>{c.category_name}</option>
					{/each}
				</select>
			</div>
			<div>
				<label class="label" for="deadline">Deadline</label>
				<input id="deadline" name="deadline" type="date" class="input" required />
			</div>
			<div>
				<label class="label" for="budget_min">Min budget ($)</label>
				<input
					id="budget_min"
					name="budget_min"
					type="number"
					min="1"
					step="0.01"
					class="input"
					required
				/>
			</div>
			<div>
				<label class="label" for="budget_max">Max budget ($)</label>
				<input
					id="budget_max"
					name="budget_max"
					type="number"
					min="1"
					step="0.01"
					class="input"
					required
				/>
			</div>
			<div class="wide">
				<span class="label">Required skills</span>
				<div class="flex flex-wrap gap-x-5 gap-y-2">
					{#each data.skills as s (s.skill_id)}
						<label class="flex items-center gap-2 text-sm" title={s.category_name}>
							<input
								type="checkbox"
								name="skills"
								value={s.skill_id}
								class="checkbox checkbox-sm"
							/>
							{s.skill_name}
						</label>
					{/each}
				</div>
			</div>
			<div class="wide">
				<label class="label" for="description">Requirements</label>
				<textarea id="description" name="description" class="textarea" rows="8" required></textarea>
			</div>
		</div>

		{#if form?.message}
			<p class="feedback mt-3 text-error">{form.message}</p>
		{/if}

		<div class="form-actions">
			<button class="btn btn-primary">Post project</button>
			<a href="/client/projects" class="btn btn-ghost">Cancel</a>
		</div>
	</fieldset>
</form>
