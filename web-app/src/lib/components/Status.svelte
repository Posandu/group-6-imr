<script lang="ts">
	let { value }: { value: string | null } = $props();

	const tone: Record<string, string> = {
		Active: 'badge-success',
		Accepted: 'badge-success',
		Completed: 'badge-success',
		Resolved: 'badge-success',
		Open: 'badge-info',
		'In-Progress': 'badge-info',
		Pending: 'badge-warning',
		'On Hold': 'badge-warning',
		Suspended: 'badge-error'
	};
</script>

<span class="badge badge-soft {tone[value ?? ''] ?? ''}">{value?.replace('-P', ' p')}</span>
