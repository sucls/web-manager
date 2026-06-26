<script lang="ts">
	import { superForm, defaults } from 'sveltekit-superforms';
	import { zod4 } from 'sveltekit-superforms/adapters';
	import { z } from 'zod';
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import { Textarea } from '$lib/components/ui/textarea';
	import * as Select from '$lib/components/ui/select';
	import * as RadioGroup from '$lib/components/ui/radio-group';
	import { Checkbox } from '$lib/components/ui/checkbox';
	import { Switch } from '$lib/components/ui/switch';
	import { Button } from '$lib/components/ui/button';
	import {
		Card,
		CardContent,
		CardDescription,
		CardHeader,
		CardTitle
	} from '$lib/components/ui/card';
	import { message } from '$lib/utils/message';

	const roles = [
		{ value: 'admin', label: '管理员' },
		{ value: 'editor', label: '编辑' },
		{ value: 'viewer', label: '访客' }
	];

	const genders = [
		{ value: 'male', label: '男' },
		{ value: 'female', label: '女' },
		{ value: 'other', label: '保密' }
	];

	const schema = z.object({
		username: z.string().min(2, '用户名至少 2 个字符'),
		email: z.string().email('请输入有效的邮箱地址'),
		age: z.coerce.number().min(18, '年龄必须大于等于 18').max(100, '年龄必须小于等于 100'),
		password: z.string().min(8, '密码至少 8 位'),
		website: z.string().url('请输入有效的 URL').optional().or(z.literal('')),
		bio: z.string().max(200, '简介最多 200 个字符').optional(),
		role: z.string().min(1, '请选择角色'),
		gender: z.string().min(1, '请选择性别'),
		subscribe: z.boolean(),
		notifications: z.boolean()
	});

	const form = superForm(
		defaults(
			{
				username: '',
				email: '',
				age: 18,
				password: '',
				website: '',
				bio: '',
				role: '',
				gender: '',
				subscribe: false,
				notifications: true
			},
			zod4(schema)
		),
		{
			validators: zod4(schema),
			SPA: true,
			resetForm: true,
			onUpdate({ form: result }) {
				if (result.valid) {
					message.success('表单提交成功', {
						description: `用户名：${result.data.username}，角色：${result.data.role}`
					});
				} else {
					message.error('表单校验失败，请检查填写内容');
				}
			}
		}
	);

	const { form: formData, enhance, submitting } = form;

	const selectedRoleLabel = $derived(
		roles.find((r) => r.value === $formData.role)?.label ?? '选择角色'
	);

	const labelClass = 'w-24 shrink-0 text-right text-[14px]';
	const controlClass = 'flex-1 text-[14px]';
	const errorClass = 'pl-[6.75rem]';
</script>

<div class="flex-1 mx-auto max-w-3xl space-y-6 p-6">
	<Card>
		<CardHeader>
			<CardTitle>表单示例</CardTitle>
			<CardDescription>使用 shadcn-svelte + sveltekit-superforms 的完整字段示例</CardDescription>
		</CardHeader>
		<CardContent>
			<form method="POST" use:enhance class="space-y-5">
				<Form.Field {form} name="username">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class={labelClass}>用户名：</Form.Label>
								<Input
									{...props}
									bind:value={$formData.username}
									placeholder="请输入用户名"
									class={controlClass}
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.Description class={errorClass}>用户唯一标识，至少 2 个字符。</Form.Description>
					<Form.FieldErrors class={errorClass} />
				</Form.Field>

				<Form.Field {form} name="email">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class={labelClass}>邮箱：</Form.Label>
								<Input
									{...props}
									type="email"
									bind:value={$formData.email}
									placeholder="name@example.com"
									class={controlClass}
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class={errorClass} />
				</Form.Field>

				<Form.Field {form} name="age">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class={labelClass}>年龄：</Form.Label>
								<Input
									{...props}
									type="number"
									bind:value={$formData.age}
									placeholder="18"
									class={controlClass}
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class={errorClass} />
				</Form.Field>

				<Form.Field {form} name="password">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class={labelClass}>密码：</Form.Label>
								<Input
									{...props}
									type="password"
									bind:value={$formData.password}
									placeholder="至少 8 位"
									class={controlClass}
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class={errorClass} />
				</Form.Field>

				<Form.Field {form} name="website">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class={labelClass}>个人网站：</Form.Label>
								<Input
									{...props}
									type="url"
									bind:value={$formData.website}
									placeholder="https://example.com"
									class={controlClass}
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class={errorClass} />
				</Form.Field>

				<Form.Field {form} name="bio">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-start gap-3">
								<Form.Label class={labelClass}>个人简介：</Form.Label>
								<Textarea
									{...props}
									bind:value={$formData.bio}
									placeholder="介绍一下自己..."
									rows={4}
									class={controlClass}
								/>
							</div>
						{/snippet}
					</Form.Control>
					<Form.Description class={errorClass}>最多 200 个字符。</Form.Description>
					<Form.FieldErrors class={errorClass} />
				</Form.Field>

				<Form.Field {form} name="role">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class={labelClass}>角色：</Form.Label>
								<Select.Root type="single" bind:value={$formData.role} name={props.name}>
									<Select.Trigger {...props} class={controlClass}>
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
					<Form.FieldErrors class={errorClass} />
				</Form.Field>

				<Form.Field {form} name="gender">
					<Form.Control>
						{#snippet children({ props })}
							<div class="flex items-center gap-3">
								<Form.Label class={labelClass}>性别：</Form.Label>
								<RadioGroup.Root
									bind:value={$formData.gender}
									name={props.name}
									class="flex flex-1 items-center gap-4 text-[14px]"
								>
									{#each genders as gender (gender.value)}
										<div class="flex items-center gap-2">
											<RadioGroup.Item value={gender.value} id={`gender-${gender.value}`} />
											<label for={`gender-${gender.value}`} class="text-[14px]"
												>{gender.label}</label
											>
										</div>
									{/each}
								</RadioGroup.Root>
							</div>
						{/snippet}
					</Form.Control>
					<Form.FieldErrors class={errorClass} />
				</Form.Field>

				<div
					class="flex flex-col gap-4 rounded-lg border border-slate-200 p-4 dark:border-slate-800"
				>
					<Form.Field {form} name="subscribe" class="flex flex-row items-center gap-3 space-y-0">
						<Form.Control>
							{#snippet children({ props })}
								<Form.Label class="w-24 shrink-0 text-right text-[14px]">订阅邮件：</Form.Label>
								<Checkbox {...props} bind:checked={$formData.subscribe} />
								<Form.Description class="flex-1 text-[14px]">
									接收每周精选内容与更新通知。
								</Form.Description>
							{/snippet}
						</Form.Control>
						<Form.FieldErrors class={errorClass} />
					</Form.Field>

					<Form.Field
						{form}
						name="notifications"
						class="flex flex-row items-center gap-3 space-y-0"
					>
						<Form.Control>
							{#snippet children({ props })}
								<Form.Label class="w-24 shrink-0 text-right text-[14px]">开启通知：</Form.Label>
								<Switch {...props} bind:checked={$formData.notifications} />
								<Form.Description class="flex-1 text-[14px]">
									启用后将在操作完成时弹出提示。
								</Form.Description>
							{/snippet}
						</Form.Control>
						<Form.FieldErrors class={errorClass} />
					</Form.Field>
				</div>

				<div class="flex justify-end gap-3 pt-2">
					<Button type="button" variant="outline" onclick={() => form.reset()}>重置</Button>
					<Form.Button disabled={$submitting}>
						{$submitting ? '提交中...' : '提交'}
					</Form.Button>
				</div>
			</form>
		</CardContent>
	</Card>
</div>
