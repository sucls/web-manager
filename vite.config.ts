import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import svg from '@poppanator/sveltekit-svg';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({
				fallback: 'index.html'
			}),
			preprocess: [mdsvex({ extensions: ['.svx', '.md'] })],
			extensions: ['.svelte', '.svx', '.md']
		}),
		svg({
			includePaths: ['./src/lib/icons/svgs/'],
			svgoOptions: {
				multipass: true,
				plugins: ['preset-default']
			}
		})
	],
	ssr: {
		noExternal: ['paneforge', 'runed']
	},
	optimizeDeps: {
		include: ['paneforge', 'runed', 'tailwind-merge', 'clsx']
	}
});
