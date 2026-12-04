<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Post a project</h1>
</div>

<form method="POST" class="panel form-wide">
	<header class="panel-header"><h2>Project details</h2></header>
	<fieldset class="panel-body fieldset">
		<label class="label" for="title">Title</label>
		<input id="title" name="title" class="input" required />

		<label class="label" for="category">AI category</label>
		<select id="category" name="category" class="select" required>
			{#each data.categories as c (c.category_id)}
				<option value={c.category_id}>{c.category_name}</option>
			{/each}
		</select>

		<div class="field-row">
			<div>
				<label class="label" for="budget">Budget ($)</label>
				<input id="budget" name="budget" type="number" min="0" step="0.01" class="input" required />
			</div>
			<div>
				<label class="label" for="deadline">Deadline</label>
				<input id="deadline" name="deadline" type="date" class="input" required />
			</div>
		</div>

		<label class="label" for="skills">Required skills</label>
		<input id="skills" name="skills" class="input" placeholder="Python, TensorFlow" />

		<label class="label" for="requirements">Requirements</label>
		<textarea id="requirements" name="requirements" class="textarea" rows="6"></textarea>

		<div class="form-actions">
			<button class="btn btn-primary">Post project</button>
			<a href="/client/projects" class="btn btn-ghost">Cancel</a>
		</div>
	</fieldset>
</form>
