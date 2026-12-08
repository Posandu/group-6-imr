<script lang="ts">
	import { skillLevels } from '#lib/constants.ts';
	import { plural } from '#lib/format.ts';
	import Layers from '@lucide/svelte/icons/layers';
	import Empty from '#lib/components/Empty.svelte';
	import { enhance } from '$app/forms';
	import { keep } from '#lib/keep.ts';
	import Reviews from '#lib/components/Reviews.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Profile &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Profile</h1>
	<a href="/freelancers/{data.profile?.user_id}" class="btn ml-auto btn-sm">View public profile</a>
</div>

<div class="vstack">
	<form method="POST" action="?/save" class="panel" use:enhance={keep}>
		<header class="panel-header"><h2>Details</h2></header>
		<fieldset class="panel-body fieldset">
			<div class="field-grid">
				<div>
					<label class="label" for="name">Full name</label>
					<input id="name" name="name" class="input" value={data.profile?.full_name} />
				</div>
				<div>
					<label class="label" for="phone">Phone</label>
					<input id="phone" name="phone" type="tel" class="input" value={data.profile?.phone} />
				</div>
				<div>
					<label class="label" for="rate">Hourly rate (Rs.)</label>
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
				<div class="wide">
					<label class="label" for="bio">Bio</label>
					<textarea id="bio" name="bio" class="textarea" rows="3" value={data.profile?.bio}
					></textarea>
				</div>
			</div>

			<div class="form-actions">
				<button class="btn btn-primary">Save changes</button>
			</div>
		</fieldset>
	</form>

	<section class="panel">
		<header class="panel-header">
			<h2>Skills</h2>
			<div class="actions"><span class="count">{data.skills.length}</span></div>
		</header>
		<div class="panel-body tags">
			{#each data.skills as s (s.id)}
				<form method="POST" action="?/removeSkill" class="badge gap-1 badge-soft" use:enhance>
					<input type="hidden" name="skill" value={s.id} />
					{s.name}<span class="opacity-60">· {s.level}</span>
					<button
						class="cursor-pointer opacity-60 hover:opacity-100"
						onclick={(e) => !confirm(`Remove ${s.name} from your skills?`) && e.preventDefault()}
						aria-label="Remove {s.name}"
					>
						×
					</button>
				</form>
			{:else}
				<p class="muted">No skills added</p>
			{/each}
		</div>
		<form method="POST" action="?/addSkill" class="panel-footer toolbar" use:enhance>
			<select name="skill" class="select w-72" required aria-label="Skill">
				{#each data.otherSkills as s (s.skill_id)}
					<option value={s.skill_id}>{s.skill_name}</option>
				{/each}
			</select>
			<select name="level" class="select w-40" aria-label="Level">
				{#each skillLevels as l (l)}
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
		<table class="table">
			<thead>
				<tr>
					<th>Service</th><th>Area</th><th class="num">Delivery</th><th class="num">Price</th>
					<th></th>
				</tr>
			</thead>
			<tbody>
				{#each data.services as s (s.id)}
					<tr class:opacity-50={!s.active}>
						<td>
							{s.title}{#if !s.active}<span class="sub">Inactive</span>{/if}
						</td>
						<td>{s.category}</td>
						<td class="num">{plural(s.days, 'day')}</td>
						<td class="num">{s.price}</td>
						<td class="num">
							{#if s.active}
								<form method="POST" action="?/removeService" use:enhance>
									<input type="hidden" name="id" value={s.id} />
									<button
										class="btn btn-ghost text-error btn-sm"
										onclick={(e) => !confirm(`Remove ${s.title}?`) && e.preventDefault()}
									>
										Remove
									</button>
								</form>
							{/if}
						</td>
					</tr>
				{:else}
					<tr>
						<td colspan="5" class="p-0">
							<Empty
								title="No services yet"
								text="List a service so clients can request it directly."
								icon={Layers}
							/>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
		<form method="POST" action="?/addService" class="panel-footer" use:enhance>
			<p class="mb-3 font-medium">Add a service</p>
			<div class="grid items-end gap-3 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_120px_100px_auto]">
				<label class="fieldset p-0">
					<span class="label">Title</span>
					<input
						name="service"
						class="input w-full"
						placeholder="e.g. Chatbot development"
						required
					/>
				</label>
				<label class="fieldset p-0">
					<span class="label">Area</span>
					<select name="category" class="select w-full">
						{#each data.categories as c (c.category_id)}
							<option value={c.category_id}>{c.category_name}</option>
						{/each}
					</select>
				</label>
				<label class="fieldset p-0">
					<span class="label">Price (Rs.)</span>
					<input name="price" type="number" min="1" step="0.01" class="input w-full" required />
				</label>
				<label class="fieldset p-0">
					<span class="label">Days</span>
					<input name="days" type="number" min="1" class="input w-full" required />
				</label>
				<button class="btn btn-primary">Add</button>
			</div>
			<label class="mt-3 fieldset p-0">
				<span class="label">Description</span>
				<input
					name="description"
					class="input w-full"
					placeholder="What the client gets, e.g. a RAG chatbot with a web widget"
				/>
			</label>
		</form>
	</section>

	<Reviews reviews={data.reviews} average={data.rating} />
</div>
