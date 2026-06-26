<script lang="ts">
	import { Pane, PaneGroup, PaneResizer } from 'paneforge';
</script>

<div class="flex-1 w-full rounded-lg border border-slate-200 p-4">
	<PaneGroup direction="horizontal" class="h-full">
		<Pane defaultSize={20} class="flex items-center justify-center rounded-l-md bg-slate-100">
			left pane
		</Pane>
		<PaneResizer class="w-2 bg-slate-300 hover:bg-sky-400" />
		<Pane defaultSize={80} class="flex items-center justify-center rounded-r-md bg-slate-100">
			center Pane
		</Pane>
	</PaneGroup>
</div>
