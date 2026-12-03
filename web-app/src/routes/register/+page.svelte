<script lang="ts">
	import { roles } from '#lib/roles.ts';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<form method="POST" class="mx-auto max-w-sm">
	<fieldset class="fieldset rounded-box border border-base-300 p-4">
		<legend class="fieldset-legend">Register</legend>

		<label class="label" for="name">Name</label>
		<input id="name" name="name" class="input w-full" required />

		<label class="label" for="email">Email</label>
		<input id="email" name="email" type="email" class="input w-full" required />

		<label class="label" for="password">Password</label>
		<input id="password" name="password" type="password" class="input w-full" required />

		<label class="label" for="role">I am a</label>
		<select id="role" name="role" class="select w-full capitalize">
			{#each roles as role (role)}
				<option value={role}>{role}</option>
			{/each}
		</select>

		{#if form?.message}
			<p class="text-error">{form.message}</p>
		{/if}

		<button class="btn mt-4 btn-primary">Create account</button>
		<p class="mt-2">Have an account? <a href="/login" class="link">Log in</a></p>
	</fieldset>
</form>
