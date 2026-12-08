<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Open projects</h1>
</div>

<section class="panel">
	<header class="panel-header">
		<form class="toolbar">
			<select name="category" class="select w-48" value={data.category}>
				<option value="">All areas</option>
				{#each data.categories as c (c.category_id)}
					<option value={String(c.category_id)}>{c.category_name}</option>
				{/each}
			</select>
			<input
				name="skill"
				class="input w-56"
				placeholder="Skill, e.g. LangChain"
				value={data.skill}
			/>
			<select name="sort" class="select w-44" value={data.sort} aria-label="Sort by">
				<option value="newest">Newest first</option>
				<option value="budget_high">Highest budget</option>
				<option value="budget_low">Lowest budget</option>
				<option value="deadline">Deadline soonest</option>
				<option value="proposals">Most proposals</option>
			</select>
			<button class="btn">Filter</button>
		</form>
		<div class="actions"><span class="count">{data.projects.length} projects</span></div>
	</header>

	<table class="table">
		<thead>
			<tr>
				<th>Project</th><th>Area</th><th class="num">Budget</th><th>Deadline</th>
				<th class="num">Proposals</th>
			</tr>
		</thead>
		<tbody>
			{#each data.projects as p (p.id)}
				<tr>
					<td><a href="/projects/{p.id}">{p.title}</a></td>
					<td>{p.area}</td>
					<td class="num">{p.budget}</td>
					<td>{p.deadline}</td>
					<td class="num">{p.proposals}</td>
				</tr>
			{:else}
				<tr><td colspan="5" class="empty">No open projects match these filters</td></tr>
			{/each}
		</tbody>
	</table>
</section>
