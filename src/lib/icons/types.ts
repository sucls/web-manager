export interface IconProps {
	/** 图标名称 / icon name */
	name?: string;
	/** 额外的 class（支持 Tailwind） / extra Tailwind classes */
	class?: string;
	/** 尺寸：数字（px）或字符串（如 '1.5em'） / size: number (px) or string (e.g. '1.5em') */
	size?: number | string;
	/** 描边颜色 / stroke color */
	stroke?: string;
	/** 填充颜色 / fill color */
	fill?: string;
	/** 点击事件 / click handler */
	onclick?: (event: MouseEvent) => void;
}
