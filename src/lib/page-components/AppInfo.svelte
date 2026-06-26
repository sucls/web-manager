<script lang="ts">
	import { onMount } from 'svelte';
	import { Icon } from '$lib/icons';

	let searchExpanded = $state(false);
	let searchValue = $state('');
	let userMenuOpen = $state(false);
	let unreadCount = $state(3);
	let isDark = $state(false);

	onMount(() => {
		const saved = localStorage.getItem('theme');
		if (saved) {
			isDark = saved === 'dark';
		} else {
			isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		}
		applyTheme();
	});

	function applyTheme() {
		if (isDark) {
			document.documentElement.classList.add('dark');
		} else {
			document.documentElement.classList.remove('dark');
		}
	}

	function toggleTheme() {
		isDark = !isDark;
		localStorage.setItem('theme', isDark ? 'dark' : 'light');
		applyTheme();
	}

	function toggleSearch() {
		searchExpanded = !searchExpanded;
		if (searchExpanded) {
			queueMicrotask(() => {
				document.getElementById('global-search-input')?.focus();
			});
		} else {
			searchValue = '';
		}
	}

	function handleSearchKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			console.log('global search:', searchValue);
			// TODO: integrate with search service
		}
		if (e.key === 'Escape') {
			searchExpanded = false;
			searchValue = '';
		}
	}

	function toggleUserMenu() {
		userMenuOpen = !userMenuOpen;
	}

	function closeUserMenu() {
		userMenuOpen = false;
	}

	function openProfile() {
		console.log('open user profile');
		// TODO: navigate to profile page
		closeUserMenu();
	}

	function logout() {
		console.log('logout');
		// TODO: call logout service
		closeUserMenu();
	}
</script>

<div class="flex items-center gap-1">
	<!-- 全局查询 -->
	<div class="relative flex items-center">
		{#if searchExpanded}
			<input
				id="global-search-input"
				type="text"
				bind:value={searchValue}
				placeholder="全局搜索..."
				class="h-8 w-44 rounded-md bg-white/20 px-3 pr-8 text-sm text-white placeholder-white/60 outline-none ring-1 ring-white/30 transition-all focus:w-64 focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 focus:ring-sky-500"
				onkeydown={handleSearchKeydown}
			/>
		{/if}
		<button
			type="button"
			class="icon-btn"
			class:absolute={searchExpanded}
			class:right-0={searchExpanded}
			onclick={toggleSearch}
			aria-label="全局搜索"
		>
			<Icon name="search" size={18} />
		</button>
	</div>

	<!-- 系统消息 -->
	<button type="button" class="icon-btn relative" aria-label="系统消息">
		<Icon name="notification" size={18} />
		{#if unreadCount > 0}
			<span
				class="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow-sm"
			>
				{unreadCount > 99 ? '99+' : unreadCount}
			</span>
		{/if}
	</button>

	<!-- 主题切换 -->
	<button
		type="button"
		class="icon-btn"
		onclick={toggleTheme}
		aria-label={isDark ? '切换到亮色主题' : '切换到暗色主题'}
	>
		<Icon name={isDark ? 'sun' : 'moon'} size={18} />
	</button>

	<!-- 用户信息 -->
	<div class="relative">
		<button
			type="button"
			class="user-trigger"
			onclick={toggleUserMenu}
			aria-expanded={userMenuOpen}
		>
			<div class="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
				<Icon name="user" size={16} />
			</div>
			<span class="hidden text-sm font-medium sm:inline">管理员</span>
			<Icon
				name="chevronDown"
				size={14}
				class="transition-transform duration-200 {userMenuOpen ? 'rotate-180' : ''}"
			/>
		</button>

		{#if userMenuOpen}
			<div
				class="absolute right-0 top-full z-50 mt-1 w-40 rounded-lg border border-slate-200 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-900"
			>
				<button
					type="button"
					class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
					onclick={openProfile}
				>
					<Icon name="user" size={16} class="text-slate-500 dark:text-slate-400" />
					<span>用户信息</span>
				</button>
				<div class="my-1 border-t border-slate-100 dark:border-slate-700"></div>
				<button
					type="button"
					class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
					onclick={logout}
				>
					<Icon name="logout" size={16} class="text-red-500 dark:text-red-400" />
					<span>退出系统</span>
				</button>
			</div>
		{/if}
	</div>
</div>

{#if userMenuOpen}
	<div class="fixed inset-0 z-40" onclick={closeUserMenu} aria-hidden="true"></div>
{/if}

<style lang="scss">
	.icon-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2rem;
		height: 2rem;
		border-radius: 0.375rem;
		color: rgb(255 255 255 / 0.9);
		background-color: transparent;
		border: none;
		transition:
			color 150ms ease,
			background-color 150ms ease;

		&:hover {
			color: white;
			background-color: rgb(255 255 255 / 0.2);
		}
	}

	.user-trigger {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.25rem 0.5rem;
		border-radius: 0.375rem;
		color: rgb(255 255 255 / 0.9);
		background-color: transparent;
		border: none;
		transition:
			color 150ms ease,
			background-color 150ms ease;

		&:hover {
			color: white;
			background-color: rgb(255 255 255 / 0.2);
		}
	}
</style>
