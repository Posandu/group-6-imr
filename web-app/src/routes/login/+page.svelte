<script lang="ts">
	import { enhance } from '$app/forms';
</script>

<svelte:head><title>Log in &gt; AI Freelance</title></svelte:head>

<div class="form">
	<div class="page-header">
		<h1>Log in</h1>
	</div>

	<form method="POST" class="panel" use:enhance>
		<fieldset class="panel-body fieldset">
			<label class="label" for="email">Email</label>
			<input id="email" name="email" type="email" class="input" autocomplete="email" required />

			<label class="label" for="password">Password</label>
			<input
				id="password"
				name="password"
				type="password"
				class="input"
				autocomplete="current-password"
				required
			/>

			<div class="form-actions">
				<button class="btn btn-primary">Log in</button>
				<span class="muted small">No account? <a href="/register" class="link">Register</a></span>
			</div>
		</fieldset>
	</form>
</div>
