<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import type { Component } from 'svelte';
	import Briefcase from '@lucide/svelte/icons/briefcase';
	import ChartColumn from '@lucide/svelte/icons/chart-column';
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import FolderKanban from '@lucide/svelte/icons/folder-kanban';
	import House from '@lucide/svelte/icons/house';
	import LogIn from '@lucide/svelte/icons/log-in';
	import LogOut from '@lucide/svelte/icons/log-out';
	import Menu from '@lucide/svelte/icons/menu';
	import Scale from '@lucide/svelte/icons/scale';
	import Search from '@lucide/svelte/icons/search';
	import Send from '@lucide/svelte/icons/send';
	import Layers from '@lucide/svelte/icons/layers';
	import Tags from '@lucide/svelte/icons/tags';
	import UserPlus from '@lucide/svelte/icons/user-plus';
	import UserRound from '@lucide/svelte/icons/user-round';
	import Users from '@lucide/svelte/icons/users';
	import Wallet from '@lucide/svelte/icons/wallet';
	import Toasts from '#lib/components/Toasts.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	let open = $state(false);

	afterNavigate(() => (open = false));

	type Link = [href: string, label: string, icon: Component];

	const links: Record<string, Link[]> = {
		freelancer: [
			['/projects', 'Find projects', Search],
			['/services', 'AI services', Layers],
			['/freelancer/proposals', 'Proposals', Send],
			['/freelancer/assignments', 'Assignments', Briefcase],
			['/freelancer/payments', 'Payments', Wallet],
			['/freelancer/profile', 'Profile', UserRound]
		],
		client: [
			['/client/projects', 'My projects', FolderKanban],
			['/client/freelancers', 'Freelancers', Users],
			['/services', 'AI services', Layers],
			['/client/payments', 'Payments', Wallet],
			['/client/profile', 'Profile', UserRound]
		],
		admin: [
			['/admin/users', 'Users', Users],
			['/admin/skills', 'Skills', Tags],
			['/admin/projects', 'Projects', FolderKanban],
			['/admin/payments', 'Payments', CreditCard],
			['/admin/disputes', 'Disputes', Scale]
		],
		manager: [['/manager/reports', 'Reports', ChartColumn]],
		guest: [
			['/', 'Home', House],
			['/projects', 'Browse projects', Search],
			['/services', 'AI services', Layers],
			['/login', 'Log in', LogIn],
			['/register', 'Register', UserPlus]
		]
	};

	const nav = $derived(links[data.user?.role ?? 'guest']);

	const initials = $derived(
		(data.user?.name ?? '')
			.split(/\s+/)
			.map((w) => w[0])
			.slice(0, 2)
			.join('')
			.toUpperCase()
	);

	const active = (href: string) =>
		page.url.pathname === href || (href !== '/' && page.url.pathname.startsWith(href + '/'));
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
				<Menu size={18} />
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
				{#each nav as [href, label, Icon] (href)}
					<li>
						<a {href} class:menu-active={active(href)}>
							<Icon size={18} strokeWidth={1.75} />{label}
						</a>
					</li>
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
							<LogOut size={16} strokeWidth={1.75} />
						</button>
					</form>
				</div>
			{/if}
		</aside>
	</div>
</div>

<Toasts />
