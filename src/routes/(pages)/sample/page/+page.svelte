<script lang="ts">
	import { Icon } from '$lib/icons';
	import CrudDemo from './CrudDemo.svelte';
	import OperationDemo from './OperationDemo.svelte';
	import FormDemo from './FormDemo.svelte';

	type TabId = 'crud' | 'operation' | 'form';

	interface Tab {
		id: TabId;
		label: string;
		icon: string;
	}

	const tabs: Tab[] = [
		{ id: 'crud', label: '基础 CRUD', icon: 'table' },
		{ id: 'operation', label: '左右操作页', icon: 'split' },
		{ id: 'form', label: '表单示例', icon: 'edit' }
	];

	let activeTab = $state<TabId>('crud');
</script>

<div class="sample-page flex h-full flex-col">
	<div class="flex-1 flex overflow-hidden">
		{#if activeTab === 'crud'}
			<CrudDemo />
		{:else if activeTab === 'operation'}
			<OperationDemo />
		{:else}
			<FormDemo />
		{/if}
	</div>

	<nav
		class="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/20 bg-slate-900/55 p-1.5 shadow-2xl shadow-black/25 ring-1 ring-white/10 backdrop-blur-2xl dark:bg-slate-950/70 dark:shadow-black/50 dark:ring-white/10"
		aria-label="示例页面切换"
	>
		{#each tabs as tab (tab.id)}
			<button
				type="button"
				class="group relative flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-all duration-200 hover:scale-105 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 {activeTab ===
				tab.id
					? 'bg-primary text-primary-foreground shadow-lg shadow-primary/35 hover:bg-primary hover:text-primary-foreground dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary'
					: ''}"
				onclick={() => (activeTab = tab.id)}
				aria-pressed={activeTab === tab.id}
			>
				<Icon name={tab.icon} size={18} />

				<span
					class="pointer-events-none absolute -top-10 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 dark:bg-slate-100 dark:text-slate-900"
				>
					{tab.label}
					<span
						class="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-900 dark:bg-slate-100"
					></span>
				</span>
			</button>
		{/each}
	</nav>
</div>
