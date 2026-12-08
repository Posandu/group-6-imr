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
				{:else if form?.message}
					<span class="feedback text-error">{form.message}</span>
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
				{#each data.skills as s (s.id)}
					<form method="POST" action="?/removeSkill" class="badge gap-1 badge-soft">
						<input type="hidden" name="skill" value={s.id} />
						{s.name}<span class="opacity-60">· {s.level}</span>
						<button
							class="cursor-pointer opacity-60 hover:opacity-100"
							aria-label="Remove {s.name}"
						>
							×
						</button>
					</form>
				{:else}
					<p class="muted">No skills added</p>
				{/each}
			</div>
			<form method="POST" action="?/addSkill" class="panel-footer toolbar">
				<select name="skill" class="select flex-1" required>
					{#each data.otherSkills as s (s.skill_id)}
						<option value={s.skill_id}>{s.skill_name}</option>
					{/each}
				</select>
				<select name="level" class="select w-36">
					{#each data.levels as l (l)}
						<option selected={l === 'Intermediate'}>{l}</option>
					{/each}
				</select>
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
							<td class="num">
								{#if s.active}
									<form method="POST" action="?/removeService">
										<input type="hidden" name="id" value={s.id} />
										<button class="btn btn-ghost text-error btn-sm">Remove</button>
									</form>
								{/if}
							</td>
						</tr>
					{:else}
						<tr><td colspan="3" class="empty">No services added</td></tr>
					{/each}
				</tbody>
			</table>
			<form method="POST" action="?/addService" class="panel-footer toolbar flex-wrap">
				<input
					name="service"
					class="input flex-1"
					placeholder="e.g. Chatbot development"
					required
				/>
				<select name="category" class="select w-44" aria-label="Category">
					{#each data.categories as c (c.category_id)}
						<option value={c.category_id}>{c.category_name}</option>
					{/each}
				</select>
				<input
					name="price"
					type="number"
					min="1"
					step="0.01"
					class="input w-28"
					placeholder="Price $"
					required
				/>
				<input name="days" type="number" min="1" class="input w-24" placeholder="Days" required />
				<button class="btn">Add</button>
			</form>
		</section>
	</div>
</div>
