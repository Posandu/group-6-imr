<script lang="ts">
	import ReviewForm from '#lib/components/ReviewForm.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<ReviewForm
	title="Review the freelancer"
	subtitle="{data.reviewee} · {data.project}"
	done={data.reviewed}
	sent={form?.success}
	message={form?.message}
/>
