<script lang="ts">
	let { value }: { value: string | null } = $props();

	const tone: Record<string, string> = {
		Active: 'badge-success',
		Accepted: 'badge-success',
		Completed: 'badge-success',
		Resolved: 'badge-success',
		Open: 'badge-info',
		'In Progress': 'badge-info',
		'Under Review': 'badge-info',
		Pending: 'badge-warning',
		Suspended: 'badge-error',
		Rejected: 'badge-error',
		Failed: 'badge-error',
		Cancelled: 'badge-error'
	};
</script>

<span class="badge badge-soft {tone[value ?? ''] ?? ''}">{value}</span>
