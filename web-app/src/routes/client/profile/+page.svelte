<script lang="ts">
	import { enhance } from '$app/forms';
	import { keep } from '#lib/keep.ts';
	import type { PageProps } from './$types';

	import { clientTypes } from '#lib/constants.ts';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Profile &gt; AI Freelance</title></svelte:head>

<div class="page-header">
	<h1>Profile</h1>
</div>

<form method="POST" class="panel" use:enhance={keep}>
	<fieldset class="panel-body fieldset">
		<div class="field-grid">
			<div>
				<label class="label" for="name">Contact name</label>
				<input id="name" name="name" class="input" value={data.profile?.display_name} />
			</div>
			<div>
				<label class="label" for="phone">Phone</label>
				<input id="phone" name="phone" type="tel" class="input" value={data.phone} />
			</div>
			<div>
				<label class="label" for="type">Client type</label>
				<select id="type" name="type" class="select" value={data.profile?.client_type}>
					{#each clientTypes as t (t)}<option>{t}</option>{/each}
				</select>
			</div>
			<div>
				<label class="label" for="organization">Organization</label>
				<input
					id="organization"
					name="organization"
					class="input"
					value={data.profile?.organization_name}
				/>
			</div>
			<div>
				<label class="label" for="industry">Industry</label>
				<input id="industry" name="industry" class="input" value={data.profile?.industry} />
			</div>
			<div>
				<label class="label" for="country">Country</label>
				<input id="country" name="country" class="input" value={data.profile?.country} />
			</div>
		</div>

		<div class="form-actions">
			<button class="btn btn-primary">Save changes</button>
		</div>
	</fieldset>
</form>
