<script lang="ts">
	// days until end_date, only shown on active work
	let { days, status }: { days: number | null; status: string } = $props();
</script>

{#if status === 'Active' && days != null}
	{#if days < 0}
		<span class="badge badge-soft badge-sm badge-error">Overdue {-days}d</span>
	{:else if days <= 7}
		<span class="badge badge-soft badge-sm badge-warning">
			{days === 0 ? 'Due today' : `Due in ${days}d`}
		</span>
	{/if}
{/if}
