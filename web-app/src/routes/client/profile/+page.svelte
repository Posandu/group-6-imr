<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Profile</h1>
</div>

<form method="POST" class="panel" use:enhance>
	<header class="panel-header">
		<h2>Organization</h2>
		<div class="actions"><span class="count">{data.profile?.client_type}</span></div>
	</header>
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
			{#if form?.success}
				<span class="feedback text-success">Saved</span>
			{:else if form?.message}
				<span class="feedback text-error">{form.message}</span>
			{/if}
		</div>
	</fieldset>
</form>
