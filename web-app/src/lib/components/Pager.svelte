<script lang="ts">
	import { page } from '$app/state';

	let {
		current,
		pages,
		param = 'page'
	}: { current: number; pages: number; param?: string } = $props();

	const href = (n: number) => {
		const url = new URL(page.url.href);
		url.searchParams.set(param, String(n));
		return url.search;
	};
</script>

{#if pages > 1}
	<nav class="panel-footer flex items-center justify-between" aria-label="Pages">
		<span class="muted small">Page {current} of {pages}</span>
		<div class="join">
			<a
				href={href(current - 1)}
				class="btn join-item btn-sm"
				class:btn-disabled={current <= 1}
				aria-disabled={current <= 1}
			>
				Previous
			</a>
			<a
				href={href(current + 1)}
				class="btn join-item btn-sm"
				class:btn-disabled={current >= pages}
				aria-disabled={current >= pages}
			>
				Next
			</a>
		</div>
	</nav>
{/if}
