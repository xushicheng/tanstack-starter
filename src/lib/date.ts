import { format, formatDistanceToNow, parseISO } from "date-fns";
import { zhCN } from "date-fns/locale";

export { zhCN as locale };
export type * from "date-fns";
export {
    format,
    formatDistance,
    formatDistanceToNow,
    formatRelative,
    parseISO,
} from "date-fns";

/**
 * 格式化日期（默认简体中文）。
 *
 * 用法:
 *   formatDate(new Date())                  // '2026年6月30日'
 *   formatDate(date, 'yyyy-MM-dd HH:mm')    // '2026-06-30 15:20'
 */
export function formatDate(
    date: Date | string | number,
    formatStr = "yyyy年M月d日",
    opts?: Parameters<typeof format>[2],
) {
    const d = typeof date === "string" ? parseISO(date) : date;
    return format(d, formatStr, { locale: zhCN, ...opts });
}

/**
 * 相对时间（默认简体中文，如“3 分钟前”）。
 *
 * 用法:
 *   formatFromNow(new Date(Date.now() - 60000))  // '大约 1 分钟前'
 */
export function formatFromNow(
    date: Date | string | number,
    opts?: Parameters<typeof formatDistanceToNow>[1],
) {
    const d = typeof date === "string" ? parseISO(date) : date;
    return formatDistanceToNow(d, { addSuffix: true, locale: zhCN, ...opts });
}
