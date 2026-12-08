<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	import { clientTypes } from '#lib/constants.ts';

	let { form }: PageProps = $props();
	let role = $state('freelancer');
	let clientType = $state('Individual');
</script>

<svelte:head><title>Register &gt; AI Freelance</title></svelte:head>

<div class="form">
	<div class="page-header">
		<h1>Create an account</h1>
	</div>

	<form method="POST" class="panel" use:enhance>
		<fieldset class="panel-body fieldset">
			<label class="label" for="name">Name</label>
			<input id="name" name="name" class="input" required />

			<label class="label" for="email">Email</label>
			<input id="email" name="email" type="email" class="input" required />

			<label class="label" for="password">Password</label>
			<input id="password" name="password" type="password" class="input" required />

			<label class="label" for="role">I am a</label>
			<select id="role" name="role" class="select" bind:value={role}>
				<option value="freelancer">Freelancer</option>
				<option value="client">Client</option>
			</select>

			{#if role === 'client'}
				<label class="label" for="clientType">Client type</label>
				<select id="clientType" name="clientType" class="select" bind:value={clientType}>
					{#each clientTypes as t (t)}<option>{t}</option>{/each}
				</select>

				{#if clientType === 'Organization'}
					<label class="label" for="organization">Organization name</label>
					<input id="organization" name="organization" class="input" required />
				{/if}

				<label class="label" for="industry">Industry</label>
				<input id="industry" name="industry" class="input" placeholder="e.g. Retail" />

				<label class="label" for="country">Country</label>
				<input id="country" name="country" class="input" value="Sri Lanka" required />
			{/if}

			{#if form?.message}
				<p class="feedback mt-3 text-error">{form.message}</p>
			{/if}

			<div class="form-actions">
				<button class="btn btn-primary">Create account</button>
				<span class="muted small">Have an account? <a href="/login" class="link">Log in</a></span>
			</div>
		</fieldset>
	</form>
</div>
