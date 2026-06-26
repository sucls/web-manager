<script lang="ts">
	import { Input } from '$lib/components/ui/input/index.js';
	import { Icon } from '$lib/icons';

	interface ComponentDoc {
		name: string;
		slug: string;
	}

	const components: ComponentDoc[] = [
		{ name: 'Accordion', slug: 'accordion' },
		{ name: 'Alert', slug: 'alert' },
		{ name: 'Alert Dialog', slug: 'alert-dialog' },
		{ name: 'Aspect Ratio', slug: 'aspect-ratio' },
		{ name: 'Avatar', slug: 'avatar' },
		{ name: 'Badge', slug: 'badge' },
		{ name: 'Breadcrumb', slug: 'breadcrumb' },
		{ name: 'Button', slug: 'button' },
		{ name: 'Button Group', slug: 'button-group' },
		{ name: 'Calendar', slug: 'calendar' },
		{ name: 'Card', slug: 'card' },
		{ name: 'Carousel', slug: 'carousel' },
		{ name: 'Chart', slug: 'chart' },
		{ name: 'Checkbox', slug: 'checkbox' },
		{ name: 'Collapsible', slug: 'collapsible' },
		{ name: 'Combobox', slug: 'combobox' },
		{ name: 'Command', slug: 'command' },
		{ name: 'Context Menu', slug: 'context-menu' },
		{ name: 'Data Table', slug: 'data-table' },
		{ name: 'Date Picker', slug: 'date-picker' },
		{ name: 'Dialog', slug: 'dialog' },
		{ name: 'Drawer', slug: 'drawer' },
		{ name: 'Dropdown Menu', slug: 'dropdown-menu' },
		{ name: 'Empty', slug: 'empty' },
		{ name: 'Field', slug: 'field' },
		{ name: 'Hover Card', slug: 'hover-card' },
		{ name: 'Input', slug: 'input' },
		{ name: 'Input Group', slug: 'input-group' },
		{ name: 'Input OTP', slug: 'input-otp' },
		{ name: 'Item', slug: 'item' },
		{ name: 'Kbd', slug: 'kbd' },
		{ name: 'Label', slug: 'label' },
		{ name: 'Menubar', slug: 'menubar' },
		{ name: 'Native Select', slug: 'native-select' },
		{ name: 'Navigation Menu', slug: 'navigation-menu' },
		{ name: 'Pagination', slug: 'pagination' },
		{ name: 'Popover', slug: 'popover' },
		{ name: 'Progress', slug: 'progress' },
		{ name: 'Radio Group', slug: 'radio-group' },
		{ name: 'Range Calendar', slug: 'range-calendar' },
		{ name: 'Resizable', slug: 'resizable' },
		{ name: 'Scroll Area', slug: 'scroll-area' },
		{ name: 'Select', slug: 'select' },
		{ name: 'Separator', slug: 'separator' },
		{ name: 'Sheet', slug: 'sheet' },
		{ name: 'Sidebar', slug: 'sidebar' },
		{ name: 'Skeleton', slug: 'skeleton' },
		{ name: 'Slider', slug: 'slider' },
		{ name: 'Sonner', slug: 'sonner' },
		{ name: 'Spinner', slug: 'spinner' },
		{ name: 'Switch', slug: 'switch' },
		{ name: 'Table', slug: 'table' },
		{ name: 'Tabs', slug: 'tabs' },
		{ name: 'Textarea', slug: 'textarea' },
		{ name: 'Toggle', slug: 'toggle' },
		{ name: 'Toggle Group', slug: 'toggle-group' },
		{ name: 'Tooltip', slug: 'tooltip' },
		{ name: 'Typography', slug: 'typography' }
	];

	let keyword = $state('');
	let selected = $state<ComponentDoc>(components[7]); // Button

	const filtered = $derived(
		components.filter((c) => c.name.toLowerCase().includes(keyword.toLowerCase()))
	);

	const docUrl = $derived(`https://www.shadcn-svelte.com/docs/components/${selected.slug}`);
	const sourceUrl = $derived(
		`https://github.com/huntabyte/shadcn-svelte/tree/main/sites/docs/src/lib/components/docs/component-preview/examples/${selected.slug}.svelte`
	);

	function toPascalCase(slug: string) {
		return slug
			.split('-')
			.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
			.join('');
	}

	const importCode = $derived(
		`import * as ${toPascalCase(selected.slug)} from '$lib/components/ui/${selected.slug}/index.js';`
	);
</script>

<div class="flex h-full gap-4">
	<aside class="flex w-64 shrink-0 flex-col rounded-lg border bg-card">
		<div class="border-b p-3">
			<h2 class="text-sm font-semibold text-muted-foreground">shadcn-svelte 组件</h2>
			<div class="mt-2">
				<Input type="text" placeholder="搜索组件..." bind:value={keyword} class="h-8 text-sm" />
			</div>
		</div>
		<div class="flex-1 overflow-y-auto p-2">
			<div class="flex flex-col gap-0.5">
				{#each filtered as item (item.slug)}
					<button
						type="button"
						class="flex items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors {selected.slug ===
						item.slug
							? 'bg-primary text-primary-foreground'
							: 'hover:bg-muted'}"
						onclick={() => (selected = item)}
					>
						<span>{item.name}</span>
						{#if selected.slug === item.slug}
							<Icon name="chevronDown" size={14} class="-rotate-90" />
						{/if}
					</button>
				{:else}
					<p class="px-3 py-2 text-sm text-muted-foreground">未找到组件</p>
				{/each}
			</div>
		</div>
	</aside>

	<section class="flex min-w-0 flex-1 flex-col gap-4 overflow-y-auto">
		<div class="rounded-lg border bg-card p-4">
			<div class="flex items-center justify-between">
				<div>
					<h1 class="text-2xl font-bold tracking-tight">{selected.name}</h1>
					<p class="text-sm text-muted-foreground">
						<a href={docUrl} target="_blank" rel="noopener noreferrer" class="hover:underline">
							查看官方文档
						</a>
					</p>
				</div>
			</div>
		</div>

		<div class="flex min-h-0 flex-1 flex-col gap-3 rounded-lg border bg-card p-4">
			<h2 class="text-sm font-semibold text-muted-foreground">组件预览</h2>
			<div class="min-h-[320px] flex-1 overflow-hidden rounded-md border bg-background">
				<iframe
					title="{selected.name} documentation"
					src={docUrl}
					class="h-full w-full"
					loading="lazy"
				></iframe>
			</div>
		</div>

		<div class="rounded-lg border bg-card p-4">
			<div class="mb-2 flex items-center justify-between">
				<h2 class="text-sm font-semibold text-muted-foreground">引入代码</h2>
				<a
					href={sourceUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="text-xs text-muted-foreground hover:underline"
				>
					查看源码
				</a>
			</div>
			<pre class="overflow-x-auto rounded-md bg-slate-950 p-3 text-xs text-slate-50"><code
					>{importCode}</code
				></pre>
		</div>
	</section>
</div>
