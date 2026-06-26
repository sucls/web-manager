<script lang="ts">
	import { Icon } from '$lib/icons';
	import type { MenuItem } from '$lib/app-types';

	interface Props {
		class?: string;
		menuItems?: MenuItem[];
		activeId?: string;
		onSelect?: (item: MenuItem) => void;
	}

	let { class: className = '', menuItems = [], activeId = '', onSelect }: Props = $props();

	function handleClick(item: MenuItem) {
		onSelect?.(item);
	}

	function itemClass(isActive: boolean) {
		const base =
			'menu-item group relative flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 ease-out focus:outline-none';
		if (isActive) {
			return `${base} bg-sky-600/70 text-white font-semibold`;
		}
		return `${base} text-white/90 hover:bg-white/15 active:bg-white/20 hover:text-white active:text-white`;
	}
</script>

<div class="app-header-menus flex items-center gap-1 ml-6 {className}">
	{#if menuItems.length}
		{#each menuItems as menuItem (menuItem.id)}
			<button
				type="button"
				class={itemClass(activeId === menuItem.id)}
				onclick={() => handleClick(menuItem)}
			>
				{#if menuItem.icon}
					<div class="menu-icon">
						<Icon name={menuItem.icon} size={18} class="text-white" />
					</div>
				{/if}
				<div class="menu-name">
					{menuItem.text}
				</div>
			</button>
		{/each}
	{/if}
</div>

<style lang="scss">
	.app-header-menus {
		.menu-item {
			border: none;
			color: inherit;
		}
	}
</style>
