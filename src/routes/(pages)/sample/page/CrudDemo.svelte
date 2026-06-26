<script lang="ts" module>
	export interface User {
		id: string;
		username: string;
		name: string;
		phone: string;
		email: string;
		role: string;
		status: 'active' | 'inactive';
	}

	const roles = ['管理员', '编辑', '访客'];
	const firstNames = ['张', '李', '王', '赵', '刘', '陈', '杨', '黄', '周', '吴'];
	const lastNames = [
		'伟',
		'芳',
		'娜',
		'敏',
		'静',
		'强',
		'磊',
		'洋',
		'艳',
		'杰',
		'勇',
		'军',
		'平',
		'刚',
		'桂英'
	];

	function randomPhone(): string {
		const prefix = [
			'138',
			'139',
			'135',
			'136',
			'137',
			'150',
			'151',
			'152',
			'157',
			'158',
			'159',
			'186',
			'187',
			'188'
		];
		const pre = prefix[Math.floor(Math.random() * prefix.length)];
		const tail = String(Math.floor(Math.random() * 100000000)).padStart(8, '0');
		return `${pre}${tail}`;
	}

	function generateUsers(count = 35): User[] {
		return Array.from({ length: count }, (_, i) => {
			const name = `${firstNames[i % firstNames.length]}${lastNames[i % lastNames.length]}`;
			const username = `user${String(i + 1).padStart(3, '0')}`;
			return {
				id: String(i + 1),
				username,
				name,
				phone: randomPhone(),
				email: `${username}@example.com`,
				role: roles[i % roles.length],
				status: i % 5 === 0 ? 'inactive' : 'active'
			};
		});
	}
</script>

<script lang="ts">
	import { SvelteSet } from 'svelte/reactivity';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import * as Table from '$lib/components/ui/table';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
	import * as Tooltip from '$lib/components/ui/tooltip';
	import { Checkbox } from '$lib/components/ui/checkbox';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Icon } from '$lib/icons';
	import { message, confirm } from '$lib/utils/message';
	import UserFormDialog from './UserFormDialog.svelte';

	let users = $state<User[]>(generateUsers());

	let filterUsername = $state('');
	let filterName = $state('');
	let filterPhone = $state('');

	let isCardView = $state(false);
	let visibleColumns = new SvelteSet<string>([
		'username',
		'name',
		'phone',
		'email',
		'role',
		'status'
	]);

	let selectedIds = new SvelteSet<string>();
	let page = $state(1);
	let pageSize = $state(50);

	let dialogOpen = $state(false);
	let editingUser = $state<User | null>(null);

	const allColumns = [
		{ key: 'username', label: '用户名' },
		{ key: 'name', label: '姓名' },
		{ key: 'phone', label: '手机号' },
		{ key: 'email', label: '邮箱' },
		{ key: 'role', label: '角色' },
		{ key: 'status', label: '状态' }
	];

	const filteredUsers = $derived(
		users.filter((u) => {
			const matchUsername =
				!filterUsername || u.username.toLowerCase().includes(filterUsername.toLowerCase());
			const matchName = !filterName || u.name.includes(filterName);
			const matchPhone = !filterPhone || u.phone.includes(filterPhone);
			return matchUsername && matchName && matchPhone;
		})
	);

	const total = $derived(filteredUsers.length);
	const totalPages = $derived(Math.max(1, Math.ceil(total / pageSize)));
	const pageUsers = $derived(filteredUsers.slice((page - 1) * pageSize, page * pageSize));

	const allPageSelected = $derived(
		pageUsers.length > 0 && pageUsers.every((u) => selectedIds.has(u.id))
	);

	function resetFilter() {
		filterUsername = '';
		filterName = '';
		filterPhone = '';
		page = 1;
	}

	function toggleColumn(key: string) {
		if (visibleColumns.has(key)) {
			visibleColumns.delete(key);
		} else {
			visibleColumns.add(key);
		}
	}

	function toggleSelectAll() {
		if (allPageSelected) {
			for (const u of pageUsers) {
				selectedIds.delete(u.id);
			}
		} else {
			for (const u of pageUsers) {
				selectedIds.add(u.id);
			}
		}
	}

	function toggleSelect(id: string) {
		if (selectedIds.has(id)) {
			selectedIds.delete(id);
		} else {
			selectedIds.add(id);
		}
	}

	function openCreate() {
		editingUser = null;
		dialogOpen = true;
	}

	function openEdit(user: User) {
		editingUser = user;
		dialogOpen = true;
	}

	function handleSubmit(user: User) {
		if (editingUser) {
			users = users.map((u) => (u.id === user.id ? user : u));
			message.success('保存成功', { description: `用户 "${user.name}" 已更新` });
		} else {
			users = [user, ...users];
			message.success('新增成功', { description: `用户 "${user.name}" 已创建` });
		}
		dialogOpen = false;
	}

	async function handleDelete(user: User) {
		const ok = await confirm.open({
			title: '确认删除',
			content: `确定删除用户 "${user.name}" 吗？删除后不可恢复。`,
			confirmText: '删除',
			cancelText: '取消',
			type: 'danger'
		});
		if (ok) {
			users = users.filter((u) => u.id !== user.id);
			selectedIds.delete(user.id);
			message.success('删除成功');
		}
	}

	async function handleBatchDelete() {
		if (selectedIds.size === 0) return;
		const ok = await confirm.open({
			title: '确认批量删除',
			content: `确定删除选中的 ${selectedIds.size} 条记录吗？`,
			confirmText: '删除',
			cancelText: '取消',
			type: 'danger'
		});
		if (ok) {
			users = users.filter((u) => !selectedIds.has(u.id));
			message.success('批量删除成功', { description: `共删除 ${selectedIds.size} 条记录` });
			selectedIds.clear();
		}
	}

	function handleExport() {
		const data = filteredUsers.map(({ id, username, name, phone, email, role, status }) => ({
			id,
			username,
			name,
			phone,
			email,
			role,
			status: status === 'active' ? '启用' : '停用'
		}));
		const json = JSON.stringify(data, null, 2);
		const blob = new Blob([json], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `users-${Date.now()}.json`;
		a.click();
		URL.revokeObjectURL(url);
		message.success('导出成功');
	}

	function handleImport() {
		message.info('导入功能示例', { description: '实际项目中可接入文件上传接口' });
	}

	function handleCardView() {
		isCardView = !isCardView;
	}

	const statusClass = (status: User['status']) =>
		status === 'active'
			? 'inline-flex rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
			: 'inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400';
</script>

<div class="flex flex-1 flex-col gap-4">
	<!-- 过滤条件 -->
	<div class="flex flex-wrap items-center gap-4 rounded-lg border bg-card p-4">
		<div class="flex items-center gap-2">
			<label
				for="filter-username"
				class="w-16 text-right text-[14px] font-medium text-muted-foreground">用户名：</label
			>
			<Input
				id="filter-username"
				type="text"
				placeholder="请输入用户名"
				class="h-8 w-48 text-[14px]"
				bind:value={filterUsername}
			/>
		</div>
		<div class="flex items-center gap-2">
			<label for="filter-name" class="w-16 text-right text-[14px] font-medium text-muted-foreground"
				>姓名：</label
			>
			<Input
				id="filter-name"
				type="text"
				placeholder="请输入姓名"
				class="h-8 w-48 text-[14px]"
				bind:value={filterName}
			/>
		</div>
		<div class="flex items-center gap-2">
			<label
				for="filter-phone"
				class="w-16 text-right text-[14px] font-medium text-muted-foreground">手机号：</label
			>
			<Input
				id="filter-phone"
				type="text"
				placeholder="请输入手机号"
				class="h-8 w-48 text-[14px]"
				bind:value={filterPhone}
			/>
		</div>
		<div class="flex items-center gap-2">
			<Button onclick={() => (page = 1)}>
				<Icon name="search" size={16} />
				查询
			</Button>
			<Button variant="outline" onclick={resetFilter}>
				<Icon name="refresh" size={16} />
				重置
			</Button>
		</div>
	</div>

	<!-- 操作按钮 -->
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div class="flex flex-wrap items-center gap-2">
			<Button title="新增用户" onclick={openCreate}>
				<Icon name="plus" size={16} />
				<span>新增</span>
			</Button>
			<Button variant="outline" title="导入数据" onclick={handleImport}>
				<Icon name="upload" size={16} />
				<span>导入</span>
			</Button>
			<Button variant="outline" title="导出当前数据" onclick={handleExport}>
				<Icon name="download" size={16} />
				<span>导出</span>
			</Button>
			{#if selectedIds.size > 0}
				<Button variant="destructive" title="批量删除" onclick={handleBatchDelete}>
					<Icon name="trash" size={16} />
					<span>删除 ({selectedIds.size})</span>
				</Button>
			{/if}
		</div>

		<div class="flex items-center gap-2">
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<Button {...props} variant="outline" title="切换视图" onclick={handleCardView}>
							<Icon name={isCardView ? 'table' : 'layout'} size={16} />
						</Button>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content>
					<p>{isCardView ? '表格视图' : '卡片视图'}</p>
				</Tooltip.Content>
			</Tooltip.Root>

			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props: tooltipProps })}
						<DropdownMenu.Root>
							<DropdownMenu.Trigger>
								{#snippet child({ props: dropdownProps })}
									<Button {...tooltipProps} {...dropdownProps} variant="outline" title="展示列配置">
										<Icon name="settings" size={16} />
									</Button>
								{/snippet}
							</DropdownMenu.Trigger>
							<DropdownMenu.Content class="w-40" align="end">
								<DropdownMenu.Label>展示列</DropdownMenu.Label>
								<DropdownMenu.Separator />
								{#each allColumns as col (col.key)}
									<DropdownMenu.CheckboxItem
										checked={visibleColumns.has(col.key)}
										onCheckedChange={() => toggleColumn(col.key)}
									>
										{col.label}
									</DropdownMenu.CheckboxItem>
								{/each}
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content>
					<p>列配置</p>
				</Tooltip.Content>
			</Tooltip.Root>
		</div>
	</div>

	<!-- 数据展示 -->
	{#if isCardView}
		<div class="flex-1 overflow-auto rounded-lg border bg-card p-4">
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each pageUsers as user (user.id)}
					<Card>
						<CardHeader class="pb-3">
							<div class="flex items-start justify-between">
								<CardTitle class="text-base">{user.name}</CardTitle>
								<span class={statusClass(user.status)}>
									{user.status === 'active' ? '启用' : '停用'}
								</span>
							</div>
						</CardHeader>
						<CardContent class="space-y-1.5 pb-3 text-sm">
							{#if visibleColumns.has('username')}<p class="text-muted-foreground">
									用户名：{user.username}
								</p>{/if}
							{#if visibleColumns.has('phone')}<p class="text-muted-foreground">
									手机号：{user.phone}
								</p>{/if}
							{#if visibleColumns.has('email')}<p class="truncate text-muted-foreground">
									邮箱：{user.email}
								</p>{/if}
							{#if visibleColumns.has('role')}<p class="text-muted-foreground">
									角色：{user.role}
								</p>{/if}
						</CardContent>
						<div class="flex justify-end gap-2 px-6 pb-4">
							<Button variant="ghost" size="icon" title="编辑" onclick={() => openEdit(user)}>
								<Icon name="edit" size={14} />
							</Button>
							<Button variant="ghost" size="icon" title="删除" onclick={() => handleDelete(user)}>
								<Icon name="trash" size={14} class="text-destructive" />
							</Button>
						</div>
					</Card>
				{:else}
					<div class="col-span-full py-8 text-center text-muted-foreground">暂无匹配数据</div>
				{/each}
			</div>
		</div>
	{:else}
		<div class="rounded-lg border bg-card flex-1 overflow-hidden">
			<Table.Root class="h-full">
				<Table.Header>
					<Table.Row class="sticky top-0 bg-card z-10">
						<Table.Head class="w-12">
							<Checkbox
								checked={allPageSelected}
								onCheckedChange={toggleSelectAll}
								aria-label="全选"
							/>
						</Table.Head>
						{#each allColumns as col (col.key)}
							{#if visibleColumns.has(col.key)}
								<Table.Head>{col.label}</Table.Head>
							{/if}
						{/each}
						<Table.Head class="w-32 text-right">操作</Table.Head>
					</Table.Row>
				</Table.Header>
				<Table.Body>
					{#each pageUsers as user (user.id)}
						<Table.Row>
							<Table.Cell>
								<Checkbox
									checked={selectedIds.has(user.id)}
									onCheckedChange={() => toggleSelect(user.id)}
									aria-label={`选择 ${user.name}`}
								/>
							</Table.Cell>
							{#if visibleColumns.has('username')}<Table.Cell>{user.username}</Table.Cell>{/if}
							{#if visibleColumns.has('name')}<Table.Cell class="font-medium"
									>{user.name}</Table.Cell
								>{/if}
							{#if visibleColumns.has('phone')}<Table.Cell>{user.phone}</Table.Cell>{/if}
							{#if visibleColumns.has('email')}<Table.Cell>{user.email}</Table.Cell>{/if}
							{#if visibleColumns.has('role')}<Table.Cell>{user.role}</Table.Cell>{/if}
							{#if visibleColumns.has('status')}
								<Table.Cell>
									<span class={statusClass(user.status)}>
										{user.status === 'active' ? '启用' : '停用'}
									</span>
								</Table.Cell>
							{/if}
							<Table.Cell class="text-right">
								<div class="flex justify-end gap-2">
									<Button variant="ghost" size="icon" title="编辑" onclick={() => openEdit(user)}>
										<Icon name="edit" size={14} />
									</Button>
									<Button
										variant="ghost"
										size="icon"
										title="删除"
										onclick={() => handleDelete(user)}
									>
										<Icon name="trash" size={14} class="text-destructive" />
									</Button>
								</div>
							</Table.Cell>
						</Table.Row>
					{:else}
						<Table.Row>
							<Table.Cell
								colspan={visibleColumns.size + 2}
								class="py-8 text-center text-muted-foreground"
							>
								暂无匹配数据
							</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		</div>
	{/if}

	<!-- 分页与状态 -->
	<div class="flex shrink-0 flex-col items-center justify-between gap-3 sm:flex-row">
		<div class="text-sm text-muted-foreground">
			共 <span class="font-medium text-foreground">{total}</span> 条记录
			{#if selectedIds.size > 0}
				，已选中 <span class="font-medium text-foreground">{selectedIds.size}</span> 条
			{/if}
		</div>

		<div class="flex items-center gap-2">
			<Button variant="outline" size="sm" onclick={() => (page = 1)} disabled={page <= 1}>
				<Icon name="chevrons-left" size={14} />
				首页
			</Button>
			<Button
				variant="outline"
				size="sm"
				onclick={() => (page = Math.max(1, page - 1))}
				disabled={page <= 1}
			>
				<Icon name="chevron-left" size={14} />
				上一页
			</Button>
			<div class="flex items-center gap-1 text-sm">
				<span class="text-muted-foreground">第</span>
				<Input
					type="number"
					min={1}
					max={totalPages}
					value={page}
					onchange={(e) => {
						const v = parseInt(e.currentTarget.value, 10);
						page = Math.min(totalPages, Math.max(1, isNaN(v) ? 1 : v));
					}}
					class="h-8 w-14 text-center"
				/>
				<span class="text-muted-foreground">/ {totalPages} 页</span>
			</div>
			<Button
				variant="outline"
				size="sm"
				onclick={() => (page = Math.min(totalPages, page + 1))}
				disabled={page >= totalPages}
			>
				下一页
				<Icon name="chevron-right" size={14} />
			</Button>
			<Button
				variant="outline"
				size="sm"
				onclick={() => (page = totalPages)}
				disabled={page >= totalPages}
			>
				末页
				<Icon name="chevrons-right" size={14} />
			</Button>
		</div>
	</div>
</div>

<UserFormDialog
	bind:open={dialogOpen}
	data={editingUser}
	onSubmit={handleSubmit}
	onCancel={() => (dialogOpen = false)}
/>
