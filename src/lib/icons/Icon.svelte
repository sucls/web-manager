<script lang="ts">
	import type { IconProps } from '$lib/icons/types';

	import { componentIcons } from '$lib/icons/components';
	import SvgIcon from '$lib/icons/SvgIcon.svelte';
	import { svgIcons } from '$lib/icons/svgs';

	interface Props extends IconProps {
		/**
		 * 图标来源。
		 * - `component`：使用 `src/lib/icons/components/` 下的 Svelte 组件
		 * - `svg`：使用 `src/lib/icons/svgs/` 下的 `.svg` 文件
		 * - `auto`：优先组件，找不到则回退到 svg 文件
		 */
		source?: 'auto' | 'component' | 'svg';
	}

	let { name = '', source = 'auto', ...rest }: Props = $props();

	const ComponentIcon = $derived(source === 'svg' ? null : (componentIcons[name] ?? null));
	const hasSvgIcon = $derived(source === 'component' ? false : name in svgIcons);
</script>

{#if ComponentIcon}
	<ComponentIcon {...rest} />
{:else if hasSvgIcon}
	<SvgIcon {name} {...rest} />
{/if}
