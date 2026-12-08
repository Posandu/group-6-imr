<script lang="ts">
	// project tracking: Hired -> In progress -> Paid in full -> Completed -> Reviewed
	let {
		status,
		paidPercent,
		reviewed,
		paid,
		amount
	}: { status: string; paidPercent: number; reviewed: boolean; paid: string; amount: string } =
		$props();

	const cancelled = $derived(status === 'Cancelled');
	const done = $derived(status === 'Completed');
	const steps = $derived([
		{ label: 'Hired', on: true },
		{ label: cancelled ? 'Cancelled' : 'In progress', on: true, error: cancelled },
		{ label: 'Paid in full', on: paidPercent >= 100 },
		{ label: 'Completed', on: done },
		{ label: 'Reviewed', on: done && reviewed }
	]);
	// the first step that isn't done yet is where the project is now
	const current = $derived(steps.findIndex((s) => !s.on));
</script>

<div class="panel-body border-b border-base-300">
	<ul class="steps w-full text-sm">
		{#each steps as s, i (s.label)}
			<li
				class="step {s.error ? 'step-error' : s.on ? 'step-primary' : ''}"
				data-content={s.error ? '✕' : s.on ? '✓' : i + 1}
				aria-current={i === current ? 'step' : undefined}
			>
				<span class={i === current ? 'font-medium' : 'muted'}>{s.label}</span>
			</li>
		{/each}
	</ul>
	<div class="mt-5 flex items-center gap-3">
		<progress class="progress flex-1 progress-primary" value={paidPercent} max="100"></progress>
		<span class="small tabular-nums">
			<strong>{paid}</strong> <span class="muted">of {amount} paid</span>
		</span>
	</div>
</div>
