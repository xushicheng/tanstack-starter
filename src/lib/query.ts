import { queryOptions, useQuery } from "@tanstack/react-query";
import { ofetch } from "ofetch";
import { z } from "zod";

/**
 * 类型安全的请求客户端（基于 ofetch）。
 *
 * 用法:
 *   const data = await api<DataType>('/users/1')
 */
export const api = ofetch.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api",
});

/**
 * 创建类型安全的 queryOptions 工厂（配合 zod 校验响应）。
 *
 * 用法:
 *   const userQuery = createQueryOptions({
 *     key: 'user',
 *     schema: userSchema,
 *     fetcher: (id: number) => api(`/users/${id}`),
 *   })
 *   const { data } = useQuery(userQuery(1))
 */
export function createQueryOptions<TParam, TData>(opts: {
    key: string;
    schema?: z.ZodType<TData>;
    fetcher: (param: TParam) => Promise<unknown>;
}) {
    return (param: TParam) =>
        queryOptions({
            queryKey: [opts.key, param] as const,
            queryFn: async () => {
                const raw = await opts.fetcher(param);
                return opts.schema ? opts.schema.parse(raw) : (raw as TData);
            },
        });
}

export { queryOptions, useQuery, z };
