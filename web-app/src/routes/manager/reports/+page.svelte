<h1 class="mb-6 text-2xl font-semibold">Reports</h1>

<div class="stats mb-8 w-full border border-base-300">
	<div class="stat">
		<div class="stat-title">Projects</div>
		<div class="stat-value">0</div>
	</div>
	<div class="stat">
		<div class="stat-title">Revenue</div>
		<div class="stat-value">$0</div>
	</div>
	<div class="stat">
		<div class="stat-title">Freelancers</div>
		<div class="stat-value">0</div>
	</div>
	<div class="stat">
		<div class="stat-title">Clients</div>
		<div class="stat-value">0</div>
	</div>
</div>

<div class="grid gap-6 md:grid-cols-2">
	{#each ['Projects by status', 'Revenue by month', 'Top freelancers', 'Popular AI services', 'Top clients'] as title (title)}
		<div class="card border border-base-300">
			<div class="card-body">
				<h2 class="card-title text-base">{title}</h2>
				<p class="opacity-60">No data yet.</p>
			</div>
		</div>
	{/each}
</div>
