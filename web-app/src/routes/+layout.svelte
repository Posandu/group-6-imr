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
	import LogOut from '@lucide/svelte/icons/log-out';
	import Menu from '@lucide/svelte/icons/menu';
	import Scale from '@lucide/svelte/icons/scale';
	import Search from '@lucide/svelte/icons/search';
	import Send from '@lucide/svelte/icons/send';
	import Layers from '@lucide/svelte/icons/layers';
	import Tags from '@lucide/svelte/icons/tags';
	import UserRound from '@lucide/svelte/icons/user-round';
	import Users from '@lucide/svelte/icons/users';
	import Wallet from '@lucide/svelte/icons/wallet';
	import Toasts from '#lib/components/Toasts.svelte';
	import { initials } from '#lib/format.ts';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	let open = $state(false);

	afterNavigate(() => (open = false));

	type Link = [href: string, label: string, icon: Component];

	const links: Record<string, Link[]> = {
		freelancer: [
			['/freelancer/assignments', 'Assignments', Briefcase],
			['/freelancer/proposals', 'Proposals', Send],
			['/freelancer/payments', 'Payments', Wallet],
			['/freelancer/disputes', 'Disputes', Scale],
			['/freelancer/profile', 'Profile', UserRound]
		],
		client: [
			['/client/projects', 'My projects', FolderKanban],
			['/client/payments', 'Payments', Wallet],
			['/client/disputes', 'Disputes', Scale],
			['/client/profile', 'Profile', UserRound]
		],
		admin: [
			['/admin/users', 'Users', Users],
			['/admin/skills', 'Skills', Tags],
			['/admin/services', 'AI services', Layers],
			['/admin/projects', 'Projects', FolderKanban],
			['/admin/payments', 'Payments', CreditCard],
			['/admin/disputes', 'Disputes', Scale]
		],
		manager: [['/manager/reports', 'Reports', ChartColumn]]
	};

	const browse: Link[] = [
		['/projects', 'Projects', Search],
		['/services', 'AI services', Layers],
		['/freelancers', 'Freelancers', Users]
	];

	const active = (href: string) =>
		page.url.pathname === href || (href !== '/' && page.url.pathname.startsWith(href + '/'));
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>AI Freelance</title>
</svelte:head>

{#if !data.user}
	<header class="border-b border-base-300 bg-base-100">
		<nav class="container-page navbar gap-2">
			<a href="/" class="brand mr-4 px-0"><span class="brand-mark">AI</span>AI Freelance</a>
			<ul class="menu menu-horizontal hidden gap-1 p-0 md:flex">
				{#each browse as [href, label] (href)}
					<li><a {href} class:menu-active={active(href)}>{label}</a></li>
				{/each}
			</ul>
			<div class="ml-auto flex gap-2">
				<a href="/login" class="btn btn-ghost btn-sm">Log in</a>
				<a href="/register" class="btn btn-primary btn-sm">Register</a>
			</div>
		</nav>
	</header>
	<main class="page">
		{@render children()}
	</main>
{:else}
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

				{#each [[data.user.role, links[data.user.role]], ['Browse', browse]] as const as [title, items] (title)}
					<ul class="menu">
						<li class="menu-title capitalize">{title}</li>
						{#each items as [href, label, Icon] (href)}
							<li>
								<a {href} class:menu-active={active(href)}>
									<Icon size={18} strokeWidth={1.75} />{label}
								</a>
							</li>
						{/each}
					</ul>
				{/each}

				<div class="sidebar-user">
					<span class="avatar-initials">{initials(data.user.name)}</span>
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
			</aside>
		</div>
	</div>
{/if}

<Toasts />
