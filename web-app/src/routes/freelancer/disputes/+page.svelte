<script lang="ts">
	import DisputeList from '#lib/components/DisputeList.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Disputes &gt; AI Freelance</title></svelte:head>

<DisputeList disputes={data.disputes} />
