import { QueryClient } from "@tanstack/react-query";
import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { routeTree } from "./routeTree.gen";

/** 创建 QueryClient。SSR 时每次请求都应创建新实例。 */
export function getQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 30 * 1000,
                refetchOnWindowFocus: false,
                retry: 1,
            },
        },
    });
}

/** 路由 context 类型，子路由可通过 beforeLoad 访问 queryClient */
export type AppRouterContext = {
    queryClient: QueryClient;
};

export function getRouter() {
    const queryClient = getQueryClient();

    const router = createTanStackRouter({
        routeTree,
        scrollRestoration: true,
        defaultPreload: "intent",
        defaultPreloadStaleTime: 0,
        context: { queryClient },
    });

    // 接入 React Query 的 SSR 适配（脱水/注水）
    setupRouterSsrQueryIntegration({ router, queryClient });

    return router;
}

declare module "@tanstack/react-router" {
    interface Register {
        router: ReturnType<typeof getRouter>;
    }
}
