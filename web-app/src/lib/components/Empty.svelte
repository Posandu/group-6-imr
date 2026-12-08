<script lang="ts">
	import type { Component } from 'svelte';
	import Inbox from '@lucide/svelte/icons/inbox';

	let {
		title,
		text = '',
		icon: Icon = Inbox,
		href = '',
		action = ''
	}: { title: string; text?: string; icon?: Component; href?: string; action?: string } = $props();
</script>

<div class="flex flex-col items-center gap-1 px-6 py-12 text-center">
	<span class="mb-2 grid size-11 place-items-center rounded-full bg-base-200 text-base-content/50">
		<Icon size={20} />
	</span>
	<p class="font-medium">{title}</p>
	{#if text}<p class="muted small max-w-sm">{text}</p>{/if}
	{#if href && action}
		<a {href} class="btn mt-3 btn-primary btn-sm">{action}</a>
	{/if}
</div>
