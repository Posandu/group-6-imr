<script lang="ts">
	import ReviewForm from '#lib/components/ReviewForm.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Review &gt; AI Freelance</title></svelte:head>

<ReviewForm
	title="Review the freelancer"
	subtitle="{data.reviewee} · {data.project}"
	done={data.reviewed}
/>
