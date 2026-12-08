<script lang="ts">
	import { enhance } from '$app/forms';
	import { roles } from '#lib/roles.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<div class="page-header">
	<h1>Log in</h1>
</div>

<div class="grid items-start gap-5 lg:grid-cols-2">
	<form method="POST" class="panel" use:enhance>
		<header class="panel-header"><h2>Your account</h2></header>
		<fieldset class="panel-body fieldset">
			<label class="label" for="email">Email</label>
			<input id="email" name="email" type="email" class="input" required />

			<label class="label" for="password">Password</label>
			<input id="password" name="password" type="password" class="input" />

			<label class="label" for="role">Role</label>
			<select id="role" name="role" class="select capitalize">
				{#each roles as role (role)}
					<option value={role}>{role}</option>
				{/each}
			</select>

			{#if form?.message}
				<p class="feedback mt-3 text-error">{form.message}</p>
			{/if}

			<div class="form-actions">
				<button class="btn btn-primary">Log in</button>
				<span class="muted small">No account? <a href="/register" class="link">Register</a></span>
			</div>
		</fieldset>
	</form>

	<form method="POST" class="panel" use:enhance>
		<header class="panel-header">
			<h2>Demo accounts</h2>
			<div class="actions"><span class="count">{data.accounts.length}</span></div>
		</header>
		<table class="table">
			<tbody>
				{#each data.accounts as a (a.email)}
					<tr>
						<td>
							{a.name}
							<span class="sub">{a.email}</span>
						</td>
						<td class="capitalize">{a.role}</td>
						<td class="num">
							<button name="account" value={a.email} class="btn btn-sm">Log in</button>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</form>
</div>
