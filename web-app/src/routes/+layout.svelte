<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	let open = $state(false);

	afterNavigate(() => (open = false));

	const links = {
		freelancer: [
			['/projects', 'Find projects'],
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

	const nav = $derived(
		data.user
			? links[data.user.role]
			: [
					['/projects', 'Browse projects'],
					['/login', 'Log in'],
					['/register', 'Register']
				]
	);

	const initials = $derived(
		(data.user?.name ?? '')
			.split(/\s+/)
			.map((w) => w[0])
			.slice(0, 2)
			.join('')
			.toUpperCase()
	);

	const active = (href: string) =>
		page.url.pathname === href || page.url.pathname.startsWith(href + '/');
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>AI Freelance</title>
</svelte:head>

<div class="drawer lg:drawer-open">
	<input id="nav" type="checkbox" class="drawer-toggle" bind:checked={open} />

	<div class="drawer-content">
		<header class="topbar lg:hidden">
			<label for="nav" class="btn btn-square btn-ghost btn-sm" aria-label="Open menu">
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M4 7h16M4 12h16M4 17h16" />
				</svg>
			</label>
			<a href="/" class="brand"><span class="brand-mark">AI</span>AI Freelance</a>
		</header>

		<main class="page">
			{@render children()}
		</main>
	</div>

	<div class="drawer-side z-10">
		<label for="nav" class="drawer-overlay" aria-label="Close menu"></label>
		<aside class="sidebar">
			<a href="/" class="brand"><span class="brand-mark">AI</span>AI Freelance</a>

			<ul class="menu">
				{#if data.user}
					<li class="menu-title capitalize">{data.user.role}</li>
				{/if}
				{#each nav as [href, label] (href)}
					<li><a {href} class:menu-active={active(href)}>{label}</a></li>
				{/each}
			</ul>

			{#if data.user}
				<div class="sidebar-user">
					<span class="avatar-initials">{initials}</span>
					<span class="who">
						<strong>{data.user.name}</strong>
						<span class="muted small capitalize">{data.user.role}</span>
					</span>
					<form method="POST" action="/logout">
						<button class="btn btn-square btn-ghost btn-sm" aria-label="Log out" title="Log out">
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3" />
							</svg>
						</button>
					</form>
				</div>
			{/if}
		</aside>
	</div>
</div>
