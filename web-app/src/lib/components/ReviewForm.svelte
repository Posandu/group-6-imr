<script lang="ts">
	let { title, sent = false }: { title: string; sent?: boolean } = $props();
</script>

<form method="POST" class="max-w-md">
	<fieldset class="fieldset rounded-box border border-base-300 p-4">
		<legend class="fieldset-legend">{title}</legend>

		<span class="label">Rating</span>
		<div class="rating">
			{#each [1, 2, 3, 4, 5] as n (n)}
				<input
					type="radio"
					name="rating"
					value={n}
					class="mask bg-warning mask-star-2"
					aria-label="{n} star"
					checked={n === 5}
				/>
			{/each}
		</div>

		<label class="label" for="comment">Comment</label>
		<textarea id="comment" name="comment" class="textarea w-full" rows="4"></textarea>

		{#if sent}
			<p class="text-success">Thanks for the review.</p>
		{/if}

		<button class="btn mt-4 btn-primary">Submit review</button>
	</fieldset>
</form>
