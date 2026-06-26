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
	<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
	<circle cx="12" cy="7" r="4" />
</svg>
