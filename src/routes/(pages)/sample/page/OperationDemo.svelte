<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import { Input } from '$lib/components/ui/input/index.js';
	import { Label } from '$lib/components/ui/label/index.js';
	import * as Accordion from '$lib/components/ui/accordion/index.js';
	import { Icon } from '$lib/icons';

	interface MenuItem {
		id: string;
		label: string;
		description: string;
	}

	interface Category {
		id: string;
		label: string;
		items: MenuItem[];
	}

	const categories: Category[] = [
		{
			id: 'basic',
			label: '基础配置',
			items: [
				{ id: 'site', label: '站点信息', description: '配置站点名称、Logo、备案号等基本信息。' },
				{ id: 'contact', label: '联系方式', description: '设置联系电话、邮箱、地址等联系信息。' }
			]
		},
		{
			id: 'security',
			label: '安全设置',
			items: [
				{
					id: 'password',
					label: '密码策略',
					description: '定义密码强度、过期时间与重试锁定规则。'
				},
				{ id: 'oauth', label: '登录认证', description: '开启或关闭 OAuth、LDAP 等第三方登录。' }
			]
		},
		{
			id: 'notify',
			label: '消息通知',
			items: [
				{ id: 'email', label: '邮件通道', description: '配置 SMTP 服务器与发件人账号。' },
				{ id: 'webhook', label: 'Webhook', description: '设置事件回调地址与重试策略。' }
			]
		}
	];

	let selectedId = $state<string>(categories[0].items[0].id);

	let selected = $derived(
		categories.flatMap((c) => c.items).find((item) => item.id === selectedId) ??
			categories[0].items[0]
	);

	let formTitle = $state('');
	let formDescription = $state('');
	let formValue = $state('');

	$effect(() => {
		formTitle = selected.label;
		formDescription = selected.description;
		formValue = '';
	});

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		alert(`已保存：${formTitle}\n描述：${formDescription}\n附加值：${formValue}`);
	}
</script>

<div class="flex-1 flex h-full gap-4">
	<aside class="w-72 shrink-0 rounded-lg border bg-card p-3">
		<h2 class="mb-3 px-2 text-sm font-semibold text-muted-foreground">配置分类</h2>
		<Accordion.Root type="multiple" value={categories.map((c) => c.id)}>
			{#each categories as category (category.id)}
				<Accordion.Item value={category.id}>
					<Accordion.Trigger class="px-2 py-2 text-sm hover:no-underline">
						<div class="flex items-center gap-2">
							<Icon name="folder" size={16} />
							{category.label}
						</div>
					</Accordion.Trigger>
					<Accordion.Content>
						<div class="flex flex-col gap-1 pl-2">
							{#each category.items as item (item.id)}
								<button
									type="button"
									class="flex items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors {selectedId ===
									item.id
										? 'bg-primary text-primary-foreground'
										: 'hover:bg-muted'}"
									onclick={() => (selectedId = item.id)}
								>
									<Icon name="fileText" size={14} />
									{item.label}
								</button>
							{/each}
						</div>
					</Accordion.Content>
				</Accordion.Item>
			{/each}
		</Accordion.Root>
	</aside>

	<section class="flex min-w-0 flex-1 flex-col rounded-lg border bg-card p-6">
		<div class="mb-6">
			<h1 class="text-2xl font-bold tracking-tight">{formTitle}</h1>
			<p class="text-sm text-muted-foreground">{formDescription}</p>
		</div>

		<form class="max-w-xl space-y-5" onsubmit={handleSubmit}>
			<div class="space-y-2">
				<Label for="title">配置项名称</Label>
				<Input id="title" bind:value={formTitle} />
			</div>

			<div class="space-y-2">
				<Label for="desc">配置说明</Label>
				<Input id="desc" bind:value={formDescription} />
			</div>

			<div class="space-y-2">
				<Label for="value">配置值</Label>
				<Input id="value" bind:value={formValue} placeholder="请输入配置值" />
			</div>

			<div class="flex items-center gap-3 pt-2">
				<Button type="submit">
					<Icon name="save" size={16} />
					保存
				</Button>
				<Button type="button" variant="outline" onclick={() => (formValue = '')}>重置</Button>
			</div>
		</form>
	</section>
</div>
