<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import { svgIcons } from '$lib/icons/svgs';

	interface Props extends SVGAttributes<SVGSVGElement> {
		/** 图标名称 / icon name */
		name: string;
		/** 尺寸：数字（px）或字符串（如 '1.5em'） / size: number (px) or string (e.g. '1.5em') */
		size?: number | string;
	}

	let { name, class: className = '', size = 24, ...rest }: Props = $props();

	const IconComponent = $derived(svgIcons[name] ?? null);

	const sizeStyle = $derived(typeof size === 'string' ? `width:${size};height:${size}` : undefined);

	const sizeValue = $derived(typeof size === 'number' ? size : undefined);
</script>

{#if IconComponent}
	<IconComponent
		class={className}
		width={sizeValue}
		height={sizeValue}
		style={sizeStyle}
		{...rest}
	/>
{/if}
