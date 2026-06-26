import { json } from '@sveltejs/kit';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const iconNodes = JSON.parse(
	readFileSync(resolve('node_modules/lucide-static/icon-nodes.json'), 'utf-8')
) as Record<string, [string, Record<string, string>][]>;
const tags = JSON.parse(
	readFileSync(resolve('node_modules/lucide-static/tags.json'), 'utf-8')
) as Record<string, string[]>;

export function GET({ url }) {
	const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();

	const names = Object.keys(iconNodes);
	const items = q
		? names
				.filter((name) => {
					const tagList = tags[name] ?? [];
					return name.toLowerCase().includes(q) || tagList.some((t) => t.toLowerCase().includes(q));
				})
				.map((name) => ({ name, tags: tags[name] ?? [] }))
		: names.slice(0, 200).map((name) => ({ name, tags: tags[name] ?? [] }));

	return json({ items, total: names.length });
}
