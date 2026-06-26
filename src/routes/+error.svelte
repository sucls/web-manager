<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Icon } from '$lib/icons';
	import { Button } from '$lib/components/ui/button/index.js';

	const status = $derived(page.status);
	const message = $derived(page.error?.message ?? '出错了');
	const is404 = $derived(status === 404);

	function goHome() {
		goto(resolve('/'));
	}

	function goBack() {
		history.back();
	}
</script>

<div class="error-page">
	<div class="error-card">
		<div class="error-icon">
			{#if is404}
				<Icon name="search" size={64} class="text-sky-500" />
			{:else}
				<Icon name="notification" size={64} class="text-amber-500" />
			{/if}
		</div>

		<h1 class="error-status">{status}</h1>

		<p class="error-title">
			{#if is404}
				页面未找到
			{:else}
				系统异常
			{/if}
		</p>

		<p class="error-message">{message}</p>

		<div class="error-actions">
			<Button variant="default" onclick={goHome}>返回首页</Button>
			<Button variant="ghost" onclick={goBack}>返回上一页</Button>
		</div>
	</div>
</div>

<style lang="scss">
	.error-page {
		display: flex;
		min-height: 100vh;
		align-items: center;
		justify-content: center;
		padding: 1.5rem;
		background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);

		:global(.dark) & {
			background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
		}
	}

	.error-card {
		max-width: 28rem;
		width: 100%;
		text-align: center;
		padding: 3rem 2rem;
		border-radius: 1rem;
		background-color: white;
		box-shadow:
			0 20px 25px -5px rgb(0 0 0 / 0.1),
			0 8px 10px -6px rgb(0 0 0 / 0.1);

		:global(.dark) & {
			background-color: #1e293b;
		}
	}

	.error-icon {
		display: flex;
		justify-content: center;
		margin-bottom: 1.5rem;
	}

	.error-status {
		margin: 0;
		font-size: 5rem;
		font-weight: 800;
		line-height: 1;
		color: #0ea5e9;
		letter-spacing: -0.05em;

		:global(.dark) & {
			color: #38bdf8;
		}
	}

	.error-title {
		margin: 1rem 0 0.5rem;
		font-size: 1.5rem;
		font-weight: 600;
		color: #1e293b;

		:global(.dark) & {
			color: #f1f5f9;
		}
	}

	.error-message {
		margin: 0 0 2rem;
		font-size: 1rem;
		color: #64748b;

		:global(.dark) & {
			color: #94a3b8;
		}
	}

	.error-actions {
		display: flex;
		justify-content: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}
</style>
