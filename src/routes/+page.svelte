<script lang="ts">
	import { resolve } from '$app/paths';
	import { HomeIcon } from '$lib/icons/components';
</script>

<div class="flex flex-col items-center justify-center gap-6 p-12 text-center">
	<HomeIcon size={64} class="text-sky-600" />
	<h1 class="text-3xl font-bold">web-manager</h1>
	<p class="max-w-md text-slate-600">SvelteKit 管理后台脚手架。下面有一些基础功能的示例页面：</p>

	<div class="flex flex-wrap justify-center gap-3">
		<a
			href={resolve('/sample/icon')}
			class="rounded-md bg-sky-600 px-5 py-2 text-white transition-colors hover:bg-sky-700"
		>
			图标示例
		</a>
		<a
			href={resolve('/sample/component')}
			class="rounded-md bg-slate-700 px-5 py-2 text-white transition-colors hover:bg-slate-800"
		>
			组件示例
		</a>
		<a
			href={resolve('/sample/layout')}
			class="rounded-md bg-slate-900 px-5 py-2 text-white transition-colors hover:bg-slate-800"
		>
			布局示例
		</a>
	</div>
</div>
