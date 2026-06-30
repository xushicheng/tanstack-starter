import { Icon, type IconifyIcon } from "@iconify/react";

export { Icon, type IconifyIcon };
export {
    addAPIProvider,
    addCollection,
    addIcon,
    listIcons,
    loadIcon,
} from "@iconify/react";

/**
 * 统一的图标组件，基于 @iconify/react 的 Icon 封装。
 *
 * 用法:
 *   <AppIcon icon="mdi:home" className="size-5" />
 *   <AppIcon icon="lucide:map-pin" className="size-4 text-blue-500" />
 *
 * 图标按需从 Iconify API 加载（开发时），生产环境建议搭配
 * @iconify/json 离线包或手动 addIcon 预置常用图标。
 */
export function AppIcon({
    icon,
    className,
    ...props
}: React.ComponentProps<typeof Icon>) {
    return <Icon icon={icon} className={className} {...props} />;
}
