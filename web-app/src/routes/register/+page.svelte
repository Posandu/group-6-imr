<script lang="ts">
	import { enhance } from '$app/forms';
	import { roles } from '#lib/roles.ts';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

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
			<select id="role" name="role" class="select capitalize">
				{#each roles as role (role)}
					<option value={role}>{role}</option>
				{/each}
			</select>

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
