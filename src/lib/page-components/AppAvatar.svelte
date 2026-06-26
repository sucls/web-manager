<script lang="ts">
	import { Icon } from '$lib/icons';

	let { icon = undefined, title = '系统名称' } = $props();
</script>

<div class="flex min-w-60 items-center gap-2">
	<div class="icon">
		{#if icon}
			<Icon name={icon} size={40} class="text-white" />
		{/if}
	</div>
	<div class="title">
		{title}
	</div>
</div>

<style lang="scss">
	.icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 48px;
		height: 48px;
	}
	.title {
		font-size: 24px;
		font-weight: 600;
	}
</style>
