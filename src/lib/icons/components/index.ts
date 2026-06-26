import type { Component } from 'svelte';
import type { IconProps } from '$lib/icons';

const modules = import.meta.glob('./*.svelte', { eager: true }) as Record<
	string,
	{ default: Component<IconProps> }
>;

function fileNameToKey(fileName: string) {
	return fileName.replace(/Icon$/, '').replace(/^./, (c) => c.toLowerCase());
}

const namedComponents: Record<string, Component<IconProps>> = {};
const componentIcons: Record<string, Component<IconProps>> = {};

for (const [path, mod] of Object.entries(modules)) {
	const fileName = path.replace(/^\.\//, '').replace(/\.svelte$/, '');
	const key = fileNameToKey(fileName);
	componentIcons[key] = mod.default;
	namedComponents[fileName] = mod.default;
}

export default componentIcons;

export { componentIcons };

export const AppIcon = namedComponents['AppIcon'];
export const HomeIcon = namedComponents['HomeIcon'];
export const SettingsIcon = namedComponents['SettingsIcon'];
export const UserIcon = namedComponents['UserIcon'];
