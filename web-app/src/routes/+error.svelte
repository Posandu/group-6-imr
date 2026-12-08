<script lang="ts">
	import { page } from '$app/state';

	const notFound = $derived(page.status === 404);
</script>

<svelte:head><title>{page.status} &gt; AI Freelance</title></svelte:head>

<div class="form">
	<div class="page-header">
		<h1>{notFound ? 'Page not found' : 'Something went wrong'}</h1>
	</div>
	<section class="panel">
		<div class="panel-body">
			<p class="mb-1 text-4xl font-medium opacity-30">{page.status}</p>
			<p class="mb-5">
				{notFound
					? (page.error?.message ?? "We couldn't find that page.")
					: 'Please try again in a moment. If it keeps happening, let an admin know.'}
			</p>
			<div class="flex gap-2">
				<a href="/" class="btn btn-primary">Go home</a>
				<button class="btn" onclick={() => history.back()}>Go back</button>
			</div>
		</div>
	</section>
</div>
