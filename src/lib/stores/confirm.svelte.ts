export type ConfirmType = 'default' | 'danger';
export type AlertType = 'default' | 'info' | 'warning' | 'error';

interface BaseState {
	open: boolean;
	title: string;
	content: string;
	confirmText: string;
}

interface ConfirmState extends BaseState {
	mode: 'confirm';
	cancelText: string;
	type: ConfirmType;
	resolve: ((value: boolean) => void) | null;
}

interface AlertState extends BaseState {
	mode: 'alert';
	type: AlertType;
	resolve: (() => void) | null;
}

type DialogState = ConfirmState | AlertState;

const initialState: DialogState = {
	open: false,
	mode: 'confirm',
	title: '',
	content: '',
	confirmText: '确定',
	cancelText: '取消',
	type: 'default',
	resolve: null
};

export const dialogState = $state<DialogState>({ ...initialState });

export function openConfirm(options: {
	title?: string;
	content?: string;
	confirmText?: string;
	cancelText?: string;
	type?: ConfirmType;
}): Promise<boolean> {
	return new Promise((resolve) => {
		dialogState.open = false;

		Object.assign(dialogState, {
			open: true,
			mode: 'confirm',
			title: options.title ?? '请确认',
			content: options.content ?? '',
			confirmText: options.confirmText ?? '确定',
			cancelText: options.cancelText ?? '取消',
			type: options.type ?? 'default',
			resolve
		} as ConfirmState);
	});
}

export function openAlert(options: {
	title?: string;
	content?: string;
	confirmText?: string;
	type?: AlertType;
}): Promise<void> {
	return new Promise((resolve) => {
		dialogState.open = false;

		Object.assign(dialogState, {
			open: true,
			mode: 'alert',
			title: options.title ?? '提示',
			content: options.content ?? '',
			confirmText: options.confirmText ?? '知道了',
			type: options.type ?? 'default',
			resolve
		} as AlertState);
	});
}

export function closeDialog(result?: boolean) {
	const state = dialogState;
	if (!state.open) return;

	if (state.mode === 'confirm') {
		state.resolve?.(result === true);
	} else {
		state.resolve?.();
	}

	state.open = false;
	state.resolve = null;
}
