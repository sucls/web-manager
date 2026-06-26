<script lang="ts">
	import { PUBLIC_SYSTEM_TITLE } from '$env/static/public';
</script>

# 技术栈说明

`{PUBLIC_SYSTEM_TITLE}` 基于以下技术栈构建。表格中列出了核心依赖、用途说明，以及对应的官方文档与源码仓库链接。

## 核心框架

| 技术         | 说明                                 | 文档                                             | GitHub                                                          |
| ------------ | ------------------------------------ | ------------------------------------------------ | --------------------------------------------------------------- |
| Svelte 5     | 前端响应式组件框架，使用 Runes 语法  | [文档](https://svelte.dev/docs/svelte/overview)  | [sveltejs/svelte](https://github.com/sveltejs/svelte)           |
| SvelteKit 2  | 全栈应用框架，支持路由、SSR/SPA 适配 | [文档](https://svelte.dev/docs/kit/introduction) | [sveltejs/kit](https://github.com/sveltejs/kit)                 |
| TypeScript 6 | 类型安全的 JavaScript 超集           | [文档](https://www.typescriptlang.org/docs/)     | [microsoft/TypeScript](https://github.com/microsoft/TypeScript) |
| Vite 8       | 下一代前端构建工具                   | [文档](https://vitejs.dev/guide/)                | [vitejs/vite](https://github.com/vitejs/vite)                   |

## 样式与 UI

| 技术                     | 说明                             | 文档                                                                                                 | GitHub                                                                                               |
| ------------------------ | -------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Tailwind CSS v4          | 原子化 CSS 框架                  | [文档](https://tailwindcss.com/docs)                                                                 | [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss)                              |
| @tailwindcss/forms       | Tailwind 表单元素默认样式插件    | [文档](https://github.com/tailwindlabs/tailwindcss-forms)                                            | [tailwindlabs/tailwindcss-forms](https://github.com/tailwindlabs/tailwindcss-forms)                  |
| @fontsource/fira-mono    | Fira Mono 字体源                 | [文档](https://fontsource.org/fonts/fira-mono)                                                       | [fontsource/font-files](https://github.com/fontsource/font-files)                                    |
| Sass                     | CSS 预处理器                     | [文档](https://sass-lang.com/documentation/)                                                         | [sass/sass](https://github.com/sass/sass)                                                            |
| shadcn-svelte            | 基于 Tailwind 的 Svelte 组件库   | [文档](https://www.shadcn-svelte.com/docs)                                                           | [huntabyte/shadcn-svelte](https://github.com/huntabyte/shadcn-svelte)                                |
| class-variance-authority | 组件变体类名管理                 | [文档](https://cva.style/docs)                                                                       | [joe-bell/cva](https://github.com/joe-bell/cva)                                                      |
| clsx + tailwind-merge    | 动态类名合并与 Tailwind 冲突解决 | [clsx](https://github.com/lukeed/clsx) / [tailwind-merge](https://github.com/dcastil/tailwind-merge) | [clsx](https://github.com/lukeed/clsx) / [tailwind-merge](https://github.com/dcastil/tailwind-merge) |

## 表单与交互

| 技术                 | 说明                              | 文档                               | GitHub                                                                              |
| -------------------- | --------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------- |
| sveltekit-superforms | SvelteKit 表单处理与验证库        | [文档](https://superforms.rocks/)  | [ciscoheat/sveltekit-superforms](https://github.com/ciscoheat/sveltekit-superforms) |
| formsnap             | 表单组件底层原语                  | [文档](https://formsnap.xyz/docs)  | [svecosystem/formsnap](https://github.com/svecosystem/formsnap)                     |
| zod                  | TypeScript 优先的 schema 校验     | [文档](https://zod.dev/)           | [colinhacks/zod](https://github.com/colinhacks/zod)                                 |
| paneforge            | 可拖拽分栏布局组件                | [文档](https://paneforge.com/docs) | [svecosystem/paneforge](https://github.com/svecosystem/paneforge)                   |
| runed                | Svelte 5 工具库（paneforge 依赖） | [文档](https://runed.dev/docs)     | [svecosystem/runed](https://github.com/svecosystem/runed)                           |

## 图标与资源

| 技术                      | 说明                        | 文档                                                | GitHub                                                                  |
| ------------------------- | --------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------- |
| @poppanator/sveltekit-svg | 将 SVG 作为 Svelte 组件导入 | [文档](https://github.com/poppanator/sveltekit-svg) | [poppanator/sveltekit-svg](https://github.com/poppanator/sveltekit-svg) |

## 数据展示

| 技术                     | 说明                       | 文档                                              | GitHub                                                                |
| ------------------------ | -------------------------- | ------------------------------------------------- | --------------------------------------------------------------------- |
| @tanstack/svelte-table   | 高性能表格组件             | [文档](https://tanstack.com/table/latest/docs)    | [TanStack/table](https://github.com/TanStack/table)                   |
| @tanstack/svelte-virtual | 虚拟滚动                   | [文档](https://tanstack.com/virtual/latest/docs)  | [TanStack/virtual](https://github.com/TanStack/virtual)               |
| Apache ECharts           | 数据可视化图表库           | [文档](https://echarts.apache.org/en/option.html) | [apache/echarts](https://github.com/apache/echarts)                   |
| LayerChart               | 基于 D3 的 Svelte 图表库   | [文档](https://www.layerchart.com/docs)           | [techniq/layerchart](https://github.com/techniq/layerchart)           |
| @xyflow/svelte           | 流程图/节点编辑器          | [文档](https://svelteflow.dev/)                   | [xyflow/xyflow](https://github.com/xyflow/xyflow)                     |
| svelte-maplibre          | MapLibre GL 的 Svelte 封装 | [文档](https://svelte-maplibre.vercel.app/)       | [dimfeld/svelte-maplibre](https://github.com/dimfeld/svelte-maplibre) |

## 认证与数据

| 技术                   | 说明                     | 文档                                                         | GitHub                                                                         |
| ---------------------- | ------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| better-auth            | 认证与授权框架           | [文档](https://www.better-auth.com/docs)                     | [better-auth/better-auth](https://github.com/better-auth/better-auth)          |
| sswr                   | Svelte 的 SWR 数据获取库 | [文档](https://www.npmjs.com/package/sswr)                   | [sveltejs/sswr](https://github.com/sveltejs/sswr)                              |
| @fire-shield/sveltekit | SvelteKit 安全增强包     | [文档](https://www.npmjs.com/package/@fire-shield/sveltekit) | [@fire-shield/sveltekit](https://www.npmjs.com/package/@fire-shield/sveltekit) |

## 内容与代码质量

| 技术     | 说明                           | 文档                                    | GitHub                                                    |
| -------- | ------------------------------ | --------------------------------------- | --------------------------------------------------------- |
| mdsvex   | Markdown 预处理为 Svelte 组件  | [文档](https://mdsvex.pngwn.io/docs/)   | [pngwn/MDsveX](https://github.com/pngwn/MDsveX)           |
| ESLint   | JavaScript/TypeScript 代码检查 | [文档](https://eslint.org/docs/latest/) | [eslint/eslint](https://github.com/eslint/eslint)         |
| Prettier | 代码格式化                     | [文档](https://prettier.io/docs/en/)    | [prettier/prettier](https://github.com/prettier/prettier) |

<style lang="scss">
	h1 {
		font-size: 2rem;
		font-weight: 700;
		margin-bottom: 0.75rem;
		color: #0f172a;

		:global(.dark) & {
			color: #f8fafc;
		}
	}

	h2 {
		font-size: 1.25rem;
		font-weight: 600;
		margin-top: 2rem;
		margin-bottom: 0.75rem;
		padding-bottom: 0.25rem;
		border-bottom: 1px solid #e2e8f0;
		color: #1e293b;

		:global(.dark) & {
			color: #e2e8f0;
			border-color: #334155;
		}
	}

	p {
		color: #475569;
		line-height: 1.6;
		margin-bottom: 1rem;

		:global(.dark) & {
			color: #94a3b8;
		}
	}

	table {
		width: 100%;
		border-collapse: collapse;
		margin-bottom: 1.5rem;
		font-size: 0.875rem;
		border: 1px solid #e2e8f0;
		border-radius: 0.5rem;
		overflow: hidden;

		:global(.dark) & {
			border-color: #334155;
		}
	}

	th,
	td {
		padding: 0.75rem 1rem;
		text-align: left;
		border-bottom: 1px solid #e2e8f0;

		:global(.dark) & {
			border-color: #334155;
		}
	}

	th {
		background-color: #f8fafc;
		font-weight: 600;
		color: #334155;

		:global(.dark) & {
			background-color: #1e293b;
			color: #e2e8f0;
		}
	}

	tr:last-child td {
		border-bottom: none;
	}

	tr {
		transition: background-color 150ms ease;
	}

	tr:hover {
		background-color: #f1f5f9;

		:global(.dark) & {
			background-color: #1e293b;
		}
	}

	a {
		color: #0284c7;
		text-decoration: none;
		font-weight: 500;

		&:hover {
			text-decoration: underline;
		}

		:global(.dark) & {
			color: #38bdf8;
		}
	}
</style>
