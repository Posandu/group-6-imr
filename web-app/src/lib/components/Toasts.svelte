<script lang="ts">
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import { Toaster, toast } from 'svelte-sonner';

	// actions return { toast } or fail(..., { message })
	$effect(() => {
		const form = page.form as { toast?: string; message?: string } | null;
		untrack(() => {
			if (form?.toast) toast.success(form.toast);
			else if (form?.message) toast.error(form.message);
		});
	});
</script>

<Toaster position="bottom-right" richColors />
