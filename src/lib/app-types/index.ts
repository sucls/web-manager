export interface MenuItem {
	id: string;
	name: string;
	text: string;
	icon?: string;
	url?: string;
	type?: 'window' | 'page' | 'link';
	children?: MenuItem[];
}
