<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { SvelteSet } from 'svelte/reactivity';
	import { Icon } from '$lib/icons';
	import type { MenuItem } from '$lib/app-types';

	interface Props {
		class?: string;
		menuItems?: MenuItem[];
	}

	let { class: className = '', menuItems = [] }: Props = $props();

	let expandedIds = new SvelteSet<string>();

	const pathname = $derived(page.url.pathname);

	function isExpanded(id: string) {
		return expandedIds.has(id);
	}

	function toggleGroup(id: string) {
		if (expandedIds.has(id)) {
			expandedIds.delete(id);
		} else {
			expandedIds.add(id);
		}
	}

	function isExternal(item: MenuItem) {
		return item.type === 'window' || (item.url?.startsWith('http') ?? false);
	}

	function isActive(item: MenuItem): boolean {
		if (!item.url || isExternal(item)) return false;
		return pathname === item.url || pathname.startsWith(item.url + '/');
	}

	function findAncestorIds(items: MenuItem[], targetPath: string): string[] | null {
		for (const item of items) {
			if (item.url && !isExternal(item) && item.url === targetPath) {
				return [];
			}
			if (item.children?.length) {
				const childIds = findAncestorIds(item.children, targetPath);
				if (childIds !== null) {
					return [item.id, ...childIds];
				}
			}
		}
		return null;
	}

	$effect(() => {
		const targetPath = pathname;
		const ancestorIds = findAncestorIds(menuItems, targetPath);
		if (ancestorIds) {
			for (const id of ancestorIds) {
				expandedIds.add(id);
			}
		}
	});

	function handleLeafClick(item: MenuItem) {
		if (!item.url) return;
		if (isExternal(item)) {
			window.open(item.url, '_blank', 'noopener,noreferrer');
		} else {
			goto(resolve(item.url as '/sample/layout'));
		}
	}
</script>

{#snippet menuNode(items: MenuItem[], level = 0)}
	{#each items as item (item.id)}
		<div class="menu-node" data-level={level}>
			{#if item.children?.length}
				<button
					type="button"
					class="group-link {isActive(item) ? 'active' : ''}"
					data-level={level}
					onclick={() => toggleGroup(item.id)}
					aria-expanded={isExpanded(item.id)}
				>
					<span class="flex items-center gap-3">
						<span class="menu-icon">
							{#if item.icon}
								<Icon name={item.icon} size={18} class="text-current" />
							{/if}
						</span>
						<span>{item.text}</span>
					</span>
					<Icon
						name="chevronDown"
						size={14}
						class="text-current/70 transition-transform duration-200 {isExpanded(item.id)
							? 'rotate-180'
							: ''}"
					/>
				</button>

				{#if isExpanded(item.id)}
					<div class="submenu">
						{@render menuNode(item.children, level + 1)}
					</div>
				{/if}
			{:else}
				<button
					type="button"
					class="leaf-link {isActive(item) ? 'active' : ''}"
					data-level={level}
					onclick={() => handleLeafClick(item)}
				>
					<span class="menu-icon">
						{#if item.icon}
							<Icon name={item.icon} size={18} class="text-current" />
						{/if}
					</span>
					<span>{item.text}</span>
				</button>
			{/if}
		</div>
	{/each}
{/snippet}

<div class="app-left-menus flex flex-col gap-1 bg-slate-100 p-3 dark:bg-slate-900 {className}">
	{#if menuItems.length}
		{@render menuNode(menuItems)}
	{/if}
</div>

<style lang="scss">
	.app-left-menus {
		min-height: 100%;
		color: #334155;

		:global(.dark) & {
			color: #e2e8f0;
		}

		.menu-node {
			&:not(:last-child) {
				margin-bottom: 0.25rem;
			}
		}

		.group-link,
		.leaf-link {
			display: flex;
			align-items: center;
			width: 100%;
			padding: 0.625rem 0.875rem;
			border-radius: 0.375rem;
			font-size: 0.875rem;
			text-align: left;
			color: inherit;
			background-color: transparent;
			border: none;
			cursor: pointer;
			transition:
				background-color 150ms ease,
				color 150ms ease;

			&:hover {
				background-color: #e2e8f0;

				:global(.dark) & {
					background-color: #334155;
				}
			}

			&:focus-visible {
				outline: none;
				box-shadow: 0 0 0 2px #0ea5e9;
			}

			&.active {
				background-color: #0ea5e9;
				color: #ffffff;

				:global(.dark) & {
					background-color: #0284c7;
				}
			}

			&[data-level='1'] {
				padding-left: 2rem;
			}

			&[data-level='2'] {
				padding-left: 3rem;
			}
		}

		.group-link {
			justify-content: space-between;
			gap: 0.5rem;
		}

		.leaf-link {
			gap: 0.75rem;
		}

		.submenu {
			margin-top: 0.25rem;
			padding: 0.25rem;
			border-radius: 0.375rem;
			background-color: rgb(226 232 240 / 0.6);

			:global(.dark) & {
				background-color: rgb(51 65 85 / 0.5);
			}
		}

		.menu-icon {
			flex: none;
			width: 18px;
			height: 18px;
			display: inline-flex;
			align-items: center;
			justify-content: center;
		}
	}
</style>
