<script lang="ts">
	import Star from '@lucide/svelte/icons/star';

	// value like '4.5'; stars=true draws five stars instead of one star and the number
	let {
		value,
		stars = false,
		size = 14
	}: { value: string | number | null; stars?: boolean; size?: number } = $props();
	const n = $derived(Number(value ?? 0));
</script>

{#if stars}
	<span class="inline-flex items-center gap-0.5 align-[-2px]" aria-label="{n} out of 5">
		{#each [1, 2, 3, 4, 5] as i (i)}
			<Star
				{size}
				strokeWidth={1.5}
				class={i <= Math.round(n) ? 'star-on' : 'star-off'}
				aria-hidden="true"
			/>
		{/each}
	</span>
{:else if value != null}
	<span class="inline-flex items-center gap-1 tabular-nums" aria-label="Rated {value} out of 5">
		<Star {size} strokeWidth={1.5} class="star-on" aria-hidden="true" />{value}
	</span>
{/if}
