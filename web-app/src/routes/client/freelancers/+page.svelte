<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Freelancers</h1>
</div>

<section class="panel">
	<header class="panel-header">
		<form class="toolbar">
			<input name="skill" class="input w-64" placeholder="Skill, e.g. OCR" value={data.skill} />
			<button class="btn">Search</button>
		</form>
		<div class="actions"><span class="count">{data.freelancers.length} freelancers</span></div>
	</header>
	<table class="table">
		<thead>
			<tr>
				<th>Freelancer</th><th>Skills</th><th class="num">Rate</th><th class="num">Rating</th>
			</tr>
		</thead>
		<tbody>
			{#each data.freelancers as f (f.id)}
				<tr>
					<td class="max-w-sm">
						<a href="/freelancers/{f.id}" class="link">{f.name}</a>
						<span class="sub">{f.experience} yrs · {f.bio}</span>
					</td>
					<td>
						<div class="tags">
							{#each f.skills as s (s)}<span class="badge badge-soft">{s}</span>{/each}
						</div>
					</td>
					<td class="num">{f.rate}</td>
					<td class="num">{f.rating}</td>
				</tr>
			{:else}
				<tr><td colspan="4" class="empty">No freelancers match that skill</td></tr>
			{/each}
		</tbody>
	</table>
</section>
