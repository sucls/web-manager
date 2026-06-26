# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
pnpm dlx sv@0.16.1 create --template demo --types ts --add prettier eslint sveltekit-adapter="adapter:static" mdsvex tailwindcss="plugins:forms" --install pnpm web-manager
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

### Components

```sh
# UI基座
npm install shadcn-svelte
#npm install @skeletonlabs/skeleton

# 表格+表单
#npm install @tanstack/svelte-table @tanstack/svelte-virtual sveltekit-superforms formsnap zod
npm install @tanstack/svelte-table@alpha @tanstack/svelte-virtual sveltekit-superforms formsnap zod

# 拖拽建模/问卷设计
npm install @xyflow/svelte

# 大屏图表
npm install layerchart echarts

# 地图（开源MapLibre）
npm install svelte-maplibre

# 认证权限
npm install better-auth @fire-shield/sveltekit

# 接口请求
npm install sswr
```
