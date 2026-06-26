<script lang="ts">
	import '$lib/page-styles/app.css';
	import '$lib/page-styles/page.scss';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { PUBLIC_SYSTEM_TITLE } from '$env/static/public';
	import AppHeader from '$lib/page-components/AppHeader.svelte';
	import AppLeftMenu from '$lib/page-components/AppLeftMenu.svelte';
	import GlobalConfirm from '$lib/page-components/GlobalConfirm.svelte';
	import { Toaster } from '$lib/components/ui/sonner';
	import { TooltipProvider } from '$lib/components/ui/tooltip';
	import type { MenuItem } from '$lib/app-types';
	import menuData from './menu.json';

	let { children } = $props();

	// fixme 加载菜单
	const menuItems: MenuItem[] = menuData as MenuItem[];

	function isExternal(item: MenuItem) {
		return item.type === 'window' || (item.url?.startsWith('http') ?? false);
	}

	function findTopMenuByPath(items: MenuItem[], path: string): MenuItem | null {
		for (const item of items) {
			if (item.children && item.children.length > 0) {
				const found = findTopMenuByPath(item.children, path);
				if (found) return item;
			} else if (!isExternal(item) && item.url) {
				if (path === item.url || path.startsWith(item.url + '/')) {
					return item;
				}
			}
		}
		return null;
	}

	function findFirstLeafUrl(items: MenuItem[]): string | null {
		for (const item of items) {
			if (item.children && item.children.length > 0) {
				const childUrl = findFirstLeafUrl(item.children);
				if (childUrl) return childUrl;
			} else if (!isExternal(item) && item.url) {
				return item.url;
			}
		}
		return null;
	}

	const activeItem = $derived(
		findTopMenuByPath(menuItems, page.url.pathname) ?? menuItems[0] ?? null
	);

	function handleSelect(item: MenuItem) {
		const url = findFirstLeafUrl(item.children ?? []);
		if (url) {
			goto(resolve(url as '/sample/layout'));
		}
	}

	const leftMenuItems = $derived(activeItem?.children ?? []);
	const isErrorPage = $derived(!!page.error);

	// 页面配置

	// 系统配置
</script>

<svelte:head>
	<title>{PUBLIC_SYSTEM_TITLE}</title>
	<meta name="description" content={PUBLIC_SYSTEM_TITLE} />
</svelte:head>

{#if isErrorPage}
	{@render children()}
{:else}
	<TooltipProvider>
		<div class="app flex h-screen flex-col overflow-hidden bg-slate-50 dark:bg-slate-950">
			<AppHeader {menuItems} activeId={activeItem?.id} onSelect={handleSelect} />

			<div class="app-body flex min-h-0 flex-1">
				<aside
					class="app-sidebar w-60 shrink-0 overflow-y-auto border-r border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-900"
				>
					<AppLeftMenu menuItems={leftMenuItems} />
				</aside>
				<main class="flex flex-1 flex-col overflow-y-auto p-4 text-slate-700 dark:text-slate-200">
					{@render children()}
				</main>
			</div>
			<!-- 提示框 -->
			<Toaster position="top-right" richColors />
			<!-- 确认框 -->
			<GlobalConfirm />
		</div>
	</TooltipProvider>
{/if}
