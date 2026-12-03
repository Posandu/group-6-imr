<script lang="ts">
	import ReviewForm from '#lib/components/ReviewForm.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<ReviewForm title="Review the freelancer" sent={form?.success} />
