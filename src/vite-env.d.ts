/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** 应用名称 */
    readonly VITE_APP_TITLE?: string;
    /** API 基础地址 */
    readonly VITE_API_BASE_URL?: string;
    /** 地图瓦片服务地址（如需自托管） */
    readonly VITE_MAP_TILE_URL?: string;
    /** 地图 token（如使用 Mapbox/高德等服务） */
    readonly VITE_MAP_TOKEN?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
