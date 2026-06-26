<script lang="ts">
	import AppAvatar from '$lib/page-components/AppAvatar.svelte';
	import AppInfo from '$lib/page-components/AppInfo.svelte';
	import AppHeaderMenu from '$lib/page-components/AppHeaderMenu.svelte';
	import { PUBLIC_SYSTEM_TITLE } from '$env/static/public';
	import type { MenuItem } from '$lib/app-types';

	interface Props {
		menuItems?: MenuItem[];
		activeId?: string;
		onSelect?: (item: MenuItem) => void;
	}

	let { menuItems = [], activeId = '', onSelect }: Props = $props();
</script>

<header class="flex h-15 items-center bg-sky-500 px-4 text-white dark:bg-sky-700">
	<AppAvatar title={PUBLIC_SYSTEM_TITLE} icon="app" />
	<AppHeaderMenu class="flex-1" {menuItems} {activeId} {onSelect} />
	<div class="ml-auto">
		<AppInfo />
	</div>
</header>
