import { toast, type ExternalToast } from 'svelte-sonner';

export type MessageType = 'default' | 'success' | 'warning' | 'error' | 'info';

export interface MessageOptions {
	description?: string;
	duration?: number;
}

export interface ConfirmOptions {
	title?: string;
	content?: string;
	confirmText?: string;
	cancelText?: string;
	type?: 'default' | 'danger';
}

export interface AlertOptions {
	title?: string;
	content?: string;
	confirmText?: string;
	type?: 'default' | 'info' | 'warning' | 'error';
}

function getToastOptions(options?: MessageOptions): ExternalToast {
	const opts: ExternalToast = {};
	if (options?.description) opts.description = options.description;
	if (options?.duration !== undefined) opts.duration = options.duration;
	return opts;
}

/**
 * 全局消息提示
 */
export const message = {
	show(type: MessageType, title: string, options?: MessageOptions) {
		const opts = getToastOptions(options);
		switch (type) {
			case 'success':
				return toast.success(title, opts);
			case 'warning':
				return toast.warning(title, opts);
			case 'error':
				return toast.error(title, opts);
			case 'info':
				return toast.info(title, opts);
			default:
				return toast(title, opts);
		}
	},

	success(title: string, options?: MessageOptions) {
		return this.show('success', title, options);
	},

	warning(title: string, options?: MessageOptions) {
		return this.show('warning', title, options);
	},

	error(title: string, options?: MessageOptions) {
		return this.show('error', title, options);
	},

	info(title: string, options?: MessageOptions) {
		return this.show('info', title, options);
	}
};

/**
 * 全局确认框（由 GlobalConfirm 组件渲染）
 */
export const confirm = {
	open(options: ConfirmOptions): Promise<boolean> {
		return import('$lib/stores/confirm.svelte').then(({ openConfirm }) => openConfirm(options));
	}
};

/**
 * 全局警告/提示框（由 GlobalConfirm 组件渲染）
 */
export const alert = {
	open(options: AlertOptions): Promise<void> {
		return import('$lib/stores/confirm.svelte').then(({ openAlert }) => openAlert(options));
	}
};
