<script lang="ts">
	import { superForm, defaults } from 'sveltekit-superforms';
	import { zod4 } from 'sveltekit-superforms/adapters';
	import { z } from 'zod';
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';
	import * as Select from '$lib/components/ui/select';
	import * as Dialog from '$lib/components/ui/dialog';
	import * as RadioGroup from '$lib/components/ui/radio-group';
	import type { User } from './CrudDemo.svelte';

	interface Props {
		open: boolean;
		data?: User | null;
		onSubmit: (user: User) => void;
		onCancel: () => void;
	}

	let { open = $bindable(false), data = null, onSubmit, onCancel }: Props = $props();

	const roles = [
		{ value: '管理员', label: '管理员' },
		{ value: '编辑', label: '编辑' },
		{ value: '访客', label: '访客' }
	];

	const schema = z.object({
		username: z.string().min(2, '用户名至少 2 个字符'),
		name: z.string().min(1, '请输入姓名'),
		phone: z.string().regex(/^1[3-9]\d{9}$/, '请输入有效的手机号'),
		email: z.string().email('请输入有效的邮箱'),
		role: z.string().min(1, '请选择角色'),
		status: z.enum(['active', 'inactive'])
	});

	const form = superForm(defaults(zod4(schema)), {
		validators: zod4(schema),
		SPA: true,
		resetForm: true,
		onUpdate({ form: result }) {
			if (result.valid) {
				onSubmit({
					id: data?.id ?? String(Date.now()),
					...result.data
				});
			}
		}
	});

	const { form: formData, enhance, submitting, reset } = form;

	$effect(() => {
		if (open) {
			reset({
				data: {
					username: data?.username ?? '',
					name: data?.name ?? '',
					phone: data?.phone ?? '',
					email: data?.email ?? '',
					role: data?.role ?? '编辑',
					status: data?.status ?? 'active'
				}
			});
		}
	});

	const selectedRoleLabel = $derived(
		roles.find((r) => r.value === $formData.role)?.label ?? '选择角色'
	);
</script>

<Dialog.Root bind:open>
	<Dialog.Content class="sm:max-w-lg">
		<Dialog.Header>
			<Dialog.Title>{data ? '编辑用户' : '新增用户'}</Dialog.Title>
			<Dialog.Description>填写下方信息后点击保存。</Dialog.Description>
		</Dialog.Header>

		<form method="POST" use:enhance class="space-y-4">
			<div class="space-y-4">
				<Form.Field {form} name="username">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class="w-20 shrink-0 text-right text-[14px]">用户名：</Form.Label>
								<Input
									{...props}
									bind:value={$formData.username}
									placeholder="请输入用户名"
									class="flex-1 text-[14px]"
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class="pl-[5.75rem]" />
				</Form.Field>

				<Form.Field {form} name="name">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class="w-20 shrink-0 text-right text-[14px]">姓名：</Form.Label>
								<Input
									{...props}
									bind:value={$formData.name}
									placeholder="请输入姓名"
									class="flex-1 text-[14px]"
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class="pl-[5.75rem]" />
				</Form.Field>

				<Form.Field {form} name="phone">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class="w-20 shrink-0 text-right text-[14px]">手机号：</Form.Label>
								<Input
									{...props}
									bind:value={$formData.phone}
									placeholder="请输入手机号"
									class="flex-1 text-[14px]"
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class="pl-[5.75rem]" />
				</Form.Field>

				<Form.Field {form} name="email">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class="w-20 shrink-0 text-right text-[14px]">邮箱：</Form.Label>
								<Input
									{...props}
									type="email"
									bind:value={$formData.email}
									placeholder="请输入邮箱"
									class="flex-1 text-[14px]"
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class="pl-[5.72rem]" />
				</Form.Field>

				<Form.Field {form} name="role">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class="w-20 shrink-0 text-right text-[14px]">角色：</Form.Label>
								<Select.Root type="single" bind:value={$formData.role} name={props.name}>
									<Select.Trigger {...props} class="flex-1 text-[14px]">
										{selectedRoleLabel}
									</Select.Trigger>
									<Select.Content>
										{#each roles as role (role.value)}
											<Select.Item value={role.value} label={role.label} />
										{/each}
									</Select.Content>
								</Select.Root>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class="pl-[5.75rem]" />
				</Form.Field>

				<Form.Field {form} name="status">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class="w-20 shrink-0 text-right text-[14px]">状态：</Form.Label>
								<RadioGroup.Root
									bind:value={$formData.status}
									name={props.name}
									class="flex h-9 flex-1 items-center gap-4 text-[14px]"
								>
									<div class="flex items-center gap-2">
										<RadioGroup.Item value="active" id="status-active" />
										<label for="status-active" class="text-[14px]">启用</label>
									</div>
									<div class="flex items-center gap-2">
										<RadioGroup.Item value="inactive" id="status-inactive" />
										<label for="status-inactive" class="text-[14px]">停用</label>
									</div>
								</RadioGroup.Root>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class="pl-[5.75rem]" />
				</Form.Field>
			</div>

			<Dialog.Footer>
				<Button type="button" variant="outline" onclick={onCancel}>取消</Button>
				<Form.Button disabled={$submitting}>
					{$submitting ? '保存中...' : '保存'}
				</Form.Button>
			</Dialog.Footer>
		</form>
	</Dialog.Content>
</Dialog.Root>
