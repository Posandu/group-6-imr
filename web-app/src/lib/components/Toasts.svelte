<script lang="ts">
	import { page } from '$app/state';
	import { fly } from 'svelte/transition';
	import CircleCheck from '@lucide/svelte/icons/circle-check';
	import CircleAlert from '@lucide/svelte/icons/circle-alert';
	import { toast, toasts } from '#lib/toast.svelte.ts';

	// every form action returns { toast } on success or fail(..., { message }) on error
	$effect(() => {
		const form = page.form as { toast?: string; message?: string } | null;
		if (form?.toast) toast(form.toast);
		else if (form?.message) toast(form.message, 'error');
	});
</script>

<div class="toast toast-end toast-bottom z-50">
	{#each toasts as t (t.id)}
		<div
			role={t.kind === 'error' ? 'alert' : 'status'}
			class="alert {t.kind === 'error' ? 'alert-error' : 'alert-success'} shadow-lg"
			transition:fly={{ y: 12, duration: 180 }}
		>
			{#if t.kind === 'error'}<CircleAlert size={18} />{:else}<CircleCheck size={18} />{/if}
			<span>{t.text}</span>
		</div>
	{/each}
</div>
