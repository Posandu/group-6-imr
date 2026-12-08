<script lang="ts">
	import DisputeList from '#lib/components/DisputeList.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<DisputeList disputes={data.disputes} />
