<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Skills and categories</h1>
</div>

<div class="split">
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
					<tr><td>{s.skill_name}</td><td>{s.category}</td><td class="num">{s.freelancers}</td></tr>
				{:else}
					<tr><td colspan="3" class="empty">No skills</td></tr>
				{/each}
			</tbody>
		</table>
		<form method="POST" action="?/addSkill" class="panel-footer toolbar">
			<input name="name" class="input flex-1" placeholder="New skill" required />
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
						<td>{c.category_name}<span class="sub">{c.description}</span></td>
						<td class="num">{c.skills}<span class="sub">skills</span></td>
					</tr>
				{:else}
					<tr><td colspan="2" class="empty">No categories</td></tr>
				{/each}
			</tbody>
		</table>
		<form method="POST" action="?/addCategory" class="panel-footer toolbar">
			<input name="name" class="input flex-1" placeholder="New category" required />
			<button class="btn">Add</button>
		</form>
	</section>
</div>
