<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	const links = {
		freelancer: [
			['/projects', 'Projects'],
			['/freelancer/proposals', 'Proposals'],
			['/freelancer/assignments', 'Assignments'],
			['/freelancer/payments', 'Payments'],
			['/freelancer/profile', 'Profile']
		],
		client: [
			['/client/projects', 'My projects'],
			['/client/freelancers', 'Freelancers'],
			['/client/payments', 'Payments'],
			['/client/profile', 'Profile']
		],
		admin: [
			['/admin/users', 'Users'],
			['/admin/skills', 'Skills'],
			['/admin/projects', 'Projects'],
			['/admin/payments', 'Payments'],
			['/admin/disputes', 'Disputes']
		],
		manager: [['/manager/reports', 'Reports']]
	};
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="navbar border-b border-base-300 px-4">
	<a href="/" class="mr-6 font-semibold">AI Freelance</a>
	<nav class="flex flex-1 gap-1">
		{#if data.user}
			{#each links[data.user.role] as [href, label] (href)}
				<a {href} class="btn btn-ghost btn-sm">{label}</a>
			{/each}
		{:else}
			<a href="/projects" class="btn btn-ghost btn-sm">Projects</a>
		{/if}
	</nav>
	{#if data.user}
		<span class="mr-3 text-sm opacity-70">{data.user.name}</span>
		<form method="POST" action="/logout">
			<button class="btn btn-sm">Log out</button>
		</form>
	{:else}
		<a href="/login" class="btn btn-ghost btn-sm">Log in</a>
		<a href="/register" class="btn btn-primary btn-sm">Register</a>
	{/if}
</div>

<main class="mx-auto max-w-5xl p-6">
	{@render children()}
</main>
