<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import * as Dialog from '$lib/components/ui/dialog';
	import { dialogState, closeDialog } from '$lib/stores/confirm.svelte';

	function handleConfirm() {
		closeDialog(true);
	}

	function handleCancel() {
		closeDialog(false);
	}

	function handleAlertConfirm() {
		closeDialog();
	}

	const typeClass = $derived(
		dialogState.type === 'danger' || dialogState.type === 'error'
			? 'text-destructive'
			: dialogState.type === 'warning'
				? 'text-amber-600'
				: ''
	);

	const confirmVariant = $derived(
		dialogState.type === 'danger' || dialogState.type === 'error' ? 'destructive' : 'default'
	) as 'default' | 'destructive';
</script>

<Dialog.Root bind:open={dialogState.open}>
	<Dialog.Content class="sm:max-w-md">
		<Dialog.Header>
			<Dialog.Title class={typeClass}>{dialogState.title}</Dialog.Title>
			{#if dialogState.content}
				<Dialog.Description>{dialogState.content}</Dialog.Description>
			{/if}
		</Dialog.Header>

		<Dialog.Footer class="gap-2 sm:justify-end">
			{#if dialogState.mode === 'confirm'}
				<Button type="button" variant="outline" onclick={handleCancel}>
					{dialogState.cancelText}
				</Button>
				<Button type="button" variant={confirmVariant} onclick={handleConfirm}>
					{dialogState.confirmText}
				</Button>
			{:else}
				<Button type="button" variant={confirmVariant} onclick={handleAlertConfirm}>
					{dialogState.confirmText}
				</Button>
			{/if}
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
