import { json, error } from '@sveltejs/kit';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const iconNodes = JSON.parse(
	readFileSync(resolve('node_modules/lucide-static/icon-nodes.json'), 'utf-8')
) as Record<string, [string, Record<string, string>][]>;

const targetDir = resolve('src/lib/icons/svgs');

function toCamelCase(name: string): string {
	return name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
}

function generateSvg(nodes: [string, Record<string, string>][]): string {
	const elements = nodes
		.map(([tag, attrs]) => {
			const attrStr = Object.entries(attrs)
				.map(([key, value]) => `${key}="${value}"`)
				.join(' ');
			return `\t<${tag} ${attrStr} />`;
		})
		.join('\n');

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n${elements}\n</svg>`;
}

export async function POST({ request }: { request: Request }) {
	const { names, overwrite = false }: { names: string[]; overwrite?: boolean } =
		await request.json();

	if (!Array.isArray(names) || names.length === 0) {
		error(400, 'names must be a non-empty array');
	}

	mkdirSync(targetDir, { recursive: true });

	const results = names.map((name) => {
		const nodes = iconNodes[name];
		if (!nodes) {
			return { name, success: false, reason: 'not found' };
		}

		const fileName = `${toCamelCase(name)}.svg`;
		const filePath = resolve(targetDir, fileName);

		if (existsSync(filePath) && !overwrite) {
			return { name, success: false, reason: 'already exists' };
		}

		try {
			writeFileSync(filePath, generateSvg(nodes), 'utf-8');
			return { name, success: true, fileName };
		} catch (e) {
			return { name, success: false, reason: (e as Error).message };
		}
	});

	return json({ results });
}
