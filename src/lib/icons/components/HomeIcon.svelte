<script lang="ts">
	import type { IconProps } from '$lib/icons/types';

	let {
		class: className = '',
		size = 24,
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
	<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
	<polyline points="9 22 9 12 15 12 15 22" />
</svg>
