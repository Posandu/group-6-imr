<script lang="ts">
	import { enhance } from '$app/forms';
	let {
		title,
		subtitle = '',
		done = false,
		sent = false,
		message = ''
	}: {
		title: string;
		subtitle?: string;
		done?: boolean;
		sent?: boolean;
		message?: string;
	} = $props();
</script>

<div class="form">
	<div class="page-header">
		<h1>{title}</h1>
		{#if subtitle}<p class="muted">{subtitle}</p>{/if}
	</div>

	{#if done && !sent}
		<section class="panel">
			<p class="panel-body muted">You already reviewed this one.</p>
		</section>
	{:else}
		<form method="POST" class="panel" use:enhance>
			<fieldset class="panel-body fieldset">
				<span class="label">Rating</span>
				<div class="rating">
					{#each [1, 2, 3, 4, 5] as n (n)}
						<input
							type="radio"
							name="rating"
							value={n}
							class="mask bg-primary mask-star-2"
							aria-label="{n} star"
							checked={n === 5}
						/>
					{/each}
				</div>

				<label class="label" for="comment">Comment</label>
				<textarea id="comment" name="comment" class="textarea" rows="5"></textarea>

				<div class="form-actions">
					<button class="btn btn-primary" disabled={sent}>Submit review</button>
					{#if sent}
						<span class="feedback text-success">Thanks for the review</span>
					{:else if message}
						<span class="feedback text-error">{message}</span>
					{/if}
				</div>
			</fieldset>
		</form>
	{/if}
</div>
