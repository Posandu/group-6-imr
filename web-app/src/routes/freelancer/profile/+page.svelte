<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Profile</h1>
</div>

<div class="split">
	<form method="POST" action="?/save" class="panel">
		<header class="panel-header"><h2>Details</h2></header>
		<fieldset class="panel-body fieldset">
			<label class="label" for="name">Full name</label>
			<input id="name" name="name" class="input" value={data.profile?.full_name} />

			<label class="label" for="bio">Bio</label>
			<textarea id="bio" name="bio" class="textarea" rows="4" value={data.profile?.bio}></textarea>

			<div class="field-row">
				<div>
					<label class="label" for="rate">Hourly rate ($)</label>
					<input
						id="rate"
						name="rate"
						type="number"
						min="0"
						step="0.01"
						class="input"
						value={data.profile?.hourly_rate}
					/>
				</div>
				<div>
					<label class="label" for="experience">Experience (years)</label>
					<input
						id="experience"
						name="experience"
						type="number"
						min="0"
						class="input"
						value={data.profile?.experience_years}
					/>
				</div>
			</div>

			<div class="form-actions">
				<button class="btn btn-primary">Save changes</button>
				{#if form?.success}
					<span class="feedback text-success">Saved</span>
				{/if}
			</div>
		</fieldset>
	</form>

	<div class="vstack">
		<section class="panel">
			<header class="panel-header">
				<h2>Skills</h2>
				<div class="actions"><span class="count">{data.skills.length}</span></div>
			</header>
			<div class="panel-body tags">
				{#each data.skills as s (s)}
					<span class="badge badge-soft">{s}</span>
				{:else}
					<p class="muted">No skills added</p>
				{/each}
			</div>
			<form method="POST" action="?/addSkill" class="panel-footer toolbar">
				<input name="skill" class="input flex-1" placeholder="e.g. PyTorch" required />
				<button class="btn">Add</button>
			</form>
		</section>

		<section class="panel">
			<header class="panel-header">
				<h2>AI services</h2>
				<div class="actions"><span class="count">{data.services.length}</span></div>
			</header>
			<table class="table-plain table">
				<tbody>
					{#each data.services as s (s.id)}
						<tr class:opacity-50={!s.active}>
							<td>
								{s.title}
								<span class="sub">{s.category} · {s.days} days{s.active ? '' : ' · inactive'}</span>
							</td>
							<td class="num">{s.price}</td>
						</tr>
					{:else}
						<tr><td class="empty">No services added</td></tr>
					{/each}
				</tbody>
			</table>
			<form method="POST" action="?/addService" class="panel-footer toolbar">
				<input
					name="service"
					class="input flex-1"
					placeholder="e.g. Chatbot development"
					required
				/>
				<button class="btn">Add</button>
			</form>
		</section>
	</div>
</div>
