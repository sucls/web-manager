import type { Component } from 'svelte';
import type { SVGAttributes } from 'svelte/elements';

export type SvgComponent = Component<SVGAttributes<SVGSVGElement>>;

const modules = import.meta.glob('./*.svg', {
	eager: true,
	query: '?component',
	import: 'default'
}) as Record<string, SvgComponent>;

function toCamelCase(name: string) {
	return name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
}

function fileNameToKey(path: string) {
	const fileName = path.replace(/^\.\//, '').replace(/\.svg$/, '');
	return toCamelCase(fileName);
}

export const svgIcons: Record<string, SvgComponent> = {};
for (const [path, component] of Object.entries(modules)) {
	const key = fileNameToKey(path);
	svgIcons[key] = component;
}

export const svgIconNames = Object.keys(svgIcons);
