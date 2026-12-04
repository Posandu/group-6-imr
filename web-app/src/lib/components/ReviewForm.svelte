<script lang="ts">
	let { title, sent = false }: { title: string; sent?: boolean } = $props();
</script>

<div class="form">
	<div class="page-header">
		<h1>{title}</h1>
	</div>

	<form method="POST" class="panel">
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
				<button class="btn btn-primary">Submit review</button>
				{#if sent}
					<span class="feedback text-success">Thanks for the review</span>
				{/if}
			</div>
		</fieldset>
	</form>
</div>
