<script lang="ts">
	import { Icon, SvgIcon, svgIconNames } from '$lib/icons';
	import { SvelteSet } from 'svelte/reactivity';
	import { componentIcons } from '$lib/icons/components';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';
	import { Checkbox } from '$lib/components/ui/checkbox';
	import { Badge } from '$lib/components/ui/badge';
	import { toast } from 'svelte-sonner';

	const componentNames = Object.keys(componentIcons);

	let svgSearch = $state('');
	let componentSearch = $state('');

	const filteredSvgNames = $derived(
		svgIconNames.filter((name) => name.toLowerCase().includes(svgSearch.toLowerCase()))
	);
	const filteredComponentNames = $derived(
		componentNames.filter((name) => name.toLowerCase().includes(componentSearch.toLowerCase()))
	);

	let copiedName = $state<string | null>(null);
	let copiedTimer: ReturnType<typeof setTimeout>;

	function copyName(name: string) {
		navigator.clipboard.writeText(name);
		copiedName = name;
		clearTimeout(copiedTimer);
		copiedTimer = setTimeout(() => {
			if (copiedName === name) copiedName = null;
		}, 1200);
	}

	// 图标下载工具
	let downloadSearch = $state('');
	let downloadResults = $state<{ name: string; tags: string[] }[]>([]);
	let selectedNames = new SvelteSet<string>();
	let isLoading = $state(false);
	let downloading = $state(false);
	let existingNames = new SvelteSet<string>(svgIconNames);

	const hasSelected = $derived(selectedNames.size > 0);
	const allSelected = $derived(
		downloadResults.length > 0 && downloadResults.every((item) => selectedNames.has(item.name))
	);

	async function searchIcons() {
		const q = downloadSearch.trim();
		if (!q) {
			downloadResults = [];
			return;
		}
		isLoading = true;
		try {
			const res = await fetch(`/api/icons/list?q=${encodeURIComponent(q)}`);
			const data = await res.json();
			downloadResults = data.items as { name: string; tags: string[] }[];
		} finally {
			isLoading = false;
		}
	}

	function toggleSelect(name: string) {
		if (selectedNames.has(name)) {
			selectedNames.delete(name);
		} else {
			selectedNames.add(name);
		}
	}

	function toggleSelectAll() {
		if (allSelected) {
			for (const item of downloadResults) {
				selectedNames.delete(item.name);
			}
		} else {
			for (const item of downloadResults) {
				selectedNames.add(item.name);
			}
		}
	}

	async function downloadSelected() {
		if (!hasSelected) return;
		downloading = true;
		try {
			const res = await fetch('/api/icons/download', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ names: Array.from(selectedNames), overwrite: false })
			});
			const data = await res.json();
			const results = data.results as {
				name: string;
				success: boolean;
				reason?: string;
				fileName?: string;
			}[];

			const successCount = results.filter((r) => r.success).length;
			const existCount = results.filter((r) => !r.success && r.reason === 'already exists').length;
			const failCount = results.length - successCount - existCount;

			if (successCount > 0) {
				const newNames = results.filter((r) => r.success).map((r) => r.name);
				for (const name of newNames) {
					existingNames.add(name);
					selectedNames.delete(name);
				}
				toast.success(`成功下载 ${successCount} 个图标`, {
					description: '刷新页面后可在上方 SVG 列表中使用新图标'
				});
			}
			if (existCount > 0) {
				toast.info(`${existCount} 个图标已存在，已跳过`);
			}
			if (failCount > 0) {
				toast.error(`${failCount} 个图标下载失败`);
			}
		} finally {
			downloading = false;
		}
	}
</script>

<div class="space-y-10 p-6">
	<section>
		<h1 class="mb-4 text-3xl font-bold">图标使用指南</h1>
		<p class="mb-6 text-slate-600 dark:text-slate-400">
			项目图标分为两类：SVG 文件（<code>src/lib/icons/svgs/</code>）和 Svelte 组件（<code
				>src/lib/icons/components/</code
			>）。推荐统一使用 <code>Icon</code> 组件，它会自动按名称查找可用图标。
		</p>

		<div class="grid gap-6 lg:grid-cols-2">
			<Card>
				<CardHeader>
					<CardTitle>统一 Icon 组件</CardTitle>
				</CardHeader>
				<CardContent class="space-y-4">
					<pre class="overflow-x-auto rounded-md bg-slate-100 p-3 text-sm dark:bg-slate-900"><code
							>&lt;Icon name="home" size=&#123;24&#125; class="text-sky-600" /&gt;</code
						></pre>
					<p class="text-sm text-slate-600 dark:text-slate-400">
						<code>source</code> 可选 <code>auto</code>（默认）、<code>component</code>、<code
							>svg</code
						>。
					</p>
					<div class="flex items-center gap-4">
						<Icon name="home" size={24} class="text-sky-600" />
						<Icon name="settings" size={32} class="text-slate-600" />
						<Icon name="app" size={48} class="text-indigo-600" />
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>直接引用图标组件</CardTitle>
				</CardHeader>
				<CardContent class="space-y-4">
					<pre class="overflow-x-auto rounded-md bg-slate-100 p-3 text-sm dark:bg-slate-900"><code
							>import &#123; HomeIcon &#125; from '$lib/icons/components';
&lt;HomeIcon size=&#123;24&#125; class="text-sky-600" /&gt;</code
						></pre>
					<p class="text-sm text-slate-600 dark:text-slate-400">
						适合需要按需引入、避免运行时查找的场景。
					</p>
					<div class="flex items-center gap-4">
						{#each componentNames.slice(0, 3) as name (name)}
							{@const Component = componentIcons[name]}
							<Component size={24} class="text-sky-600" />
						{/each}
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>SvgIcon 组件</CardTitle>
				</CardHeader>
				<CardContent class="space-y-4">
					<pre class="overflow-x-auto rounded-md bg-slate-100 p-3 text-sm dark:bg-slate-900"><code
							>&lt;SvgIcon name="home" size=&#123;24&#125; class="text-sky-600" /&gt;</code
						></pre>
					<p class="text-sm text-slate-600 dark:text-slate-400">
						强制使用 <code>src/lib/icons/svgs/</code> 下的 .svg 文件。
					</p>
					<div class="flex items-center gap-4">
						<SvgIcon name="home" size={24} class="text-sky-600" />
						<SvgIcon name="settings" size={32} class="text-slate-600" />
						<SvgIcon name="app" size={48} class="text-indigo-600" />
					</div>
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle>新增图标</CardTitle>
				</CardHeader>
				<CardContent class="space-y-2 text-sm text-slate-600 dark:text-slate-400">
					<p>
						<strong>SVG：</strong>将 .svg 文件放入 <code>src/lib/icons/svgs/</code>，文件名即
						name（会自动转为 camelCase）。
					</p>
					<p>
						<strong>组件：</strong>在 <code>src/lib/icons/components/</code> 新建
						<code>XxxIcon.svelte</code>，会自动注册为 <code>xxx</code>。
					</p>
				</CardContent>
			</Card>
		</div>
	</section>

	<section>
		<Card>
			<CardHeader>
				<CardTitle>从 Lucide 下载图标</CardTitle>
				<CardDescription class="flex flex-wrap items-center gap-x-4 gap-y-1">
					<span>
						搜索并勾选需要的 Lucide 图标，点击下载即可自动写入 <code>src/lib/icons/svgs/</code>。
						下载完成后请刷新页面。
					</span>
					<a
						href="https://lucide.dev/icons/"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1 text-sm font-medium text-sky-600 hover:text-sky-700 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
					>
						去 Lucide 官网查看图标
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path
								d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
							/></svg
						>
					</a>
				</CardDescription>
			</CardHeader>
			<CardContent class="space-y-4">
				<div class="flex flex-col gap-3 sm:flex-row">
					<Input
						class="flex-1"
						placeholder="搜索图标名称或标签，如 home、arrow、user..."
						bind:value={downloadSearch}
						onkeydown={(e) => e.key === 'Enter' && searchIcons()}
					/>
					<Button onclick={searchIcons} disabled={isLoading}>
						{isLoading ? '搜索中...' : '搜索'}
					</Button>
				</div>

				{#if downloadResults.length > 0}
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-3">
							<Checkbox checked={allSelected} onCheckedChange={toggleSelectAll} aria-label="全选" />
							<span class="text-sm text-slate-600 dark:text-slate-400">
								已选 {selectedNames.size} 个
							</span>
						</div>
						<Button onclick={downloadSelected} disabled={!hasSelected || downloading}>
							{downloading ? '下载中...' : `下载选中 (${selectedNames.size})`}
						</Button>
					</div>

					<div class="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
						{#each downloadResults as item (item.name)}
							{@const isExisting = existingNames.has(
								item.name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
							)}
							<label
								class="relative flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-sm transition-colors hover:border-sky-300 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-700 dark:hover:bg-sky-950 {isExisting
									? 'opacity-70'
									: ''}"
							>
								<Checkbox
									checked={selectedNames.has(item.name)}
									onCheckedChange={() => toggleSelect(item.name)}
									class="absolute top-2 left-2"
									aria-label={`选择 ${item.name}`}
								/>
								{#if isExisting}
									<Badge variant="secondary" class="absolute top-2 right-2 text-[10px]"
										>已存在</Badge
									>
								{/if}
								<img
									src={`https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/${item.name}.svg`}
									alt={item.name}
									class="h-7 w-7 text-slate-700 dark:text-slate-200"
									loading="lazy"
								/>
								<span class="truncate text-xs text-slate-600 dark:text-slate-400">{item.name}</span>
							</label>
						{/each}
					</div>
				{:else if !isLoading && downloadSearch.trim()}
					<p class="py-8 text-center text-slate-500">未找到匹配的图标</p>
				{/if}
			</CardContent>
		</Card>
	</section>

	<section>
		<div class="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
			<h2 class="text-2xl font-bold">
				SVG 图标
				<Badge variant="secondary">{filteredSvgNames.length}</Badge>
			</h2>
			<Input class="w-full sm:w-64" placeholder="搜索 SVG 图标..." bind:value={svgSearch} />
		</div>

		{#if filteredSvgNames.length}
			<div
				class="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12"
			>
				{#each filteredSvgNames as name (name)}
					<button
						type="button"
						class="group relative flex flex-col items-center gap-1.5 rounded-md border border-slate-200 bg-white p-2 text-sm transition-colors hover:border-sky-300 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-700 dark:hover:bg-sky-950"
						onclick={() => copyName(name)}
						title="点击复制名称"
					>
						<SvgIcon {name} size={22} class="text-slate-700 dark:text-slate-200" />
						<span class="truncate text-[11px] text-slate-600 dark:text-slate-400">
							{copiedName === name ? '已复制' : name}
						</span>
					</button>
				{/each}
			</div>
		{:else}
			<p class="py-8 text-center text-slate-500">未找到匹配的 SVG 图标</p>
		{/if}
	</section>

	<section>
		<div class="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
			<h2 class="text-2xl font-bold">
				组件图标
				<Badge variant="secondary">{filteredComponentNames.length}</Badge>
			</h2>
			<Input class="w-full sm:w-64" placeholder="搜索组件图标..." bind:value={componentSearch} />
		</div>

		{#if filteredComponentNames.length}
			<div
				class="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12"
			>
				{#each filteredComponentNames as name (name)}
					{@const Component = componentIcons[name]}
					<button
						type="button"
						class="group relative flex flex-col items-center gap-1.5 rounded-md border border-slate-200 bg-white p-2 text-sm transition-colors hover:border-sky-300 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-700 dark:hover:bg-sky-950"
						onclick={() => copyName(name)}
						title="点击复制名称"
					>
						<Component size={22} class="text-slate-700 dark:text-slate-200" />
						<span class="truncate text-[11px] text-slate-600 dark:text-slate-400">
							{copiedName === name ? '已复制' : name}
						</span>
					</button>
				{/each}
			</div>
		{:else}
			<p class="py-8 text-center text-slate-500">未找到匹配的组件图标</p>
		{/if}
	</section>
</div>
