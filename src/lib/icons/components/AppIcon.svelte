<script lang="ts">
	import type { IconProps } from '$lib/icons/types';

	let {
		class: className = '',
		size = 32,
		stroke = 'currentColor',
		fill = 'none'
	}: IconProps = $props();
</script>

<svg
	class={className}
	width={typeof size === 'number' ? size : undefined}
	height={typeof size === 'number' ? size : undefined}
	style={typeof size === 'string' ? `width:${size};height:${size}` : undefined}
	viewBox="0 0 24 24"
	{fill}
	{stroke}
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
>
	<rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
	<line x1="8" y1="21" x2="16" y2="21" />
	<line x1="12" y1="17" x2="12" y2="21" />
</svg>
