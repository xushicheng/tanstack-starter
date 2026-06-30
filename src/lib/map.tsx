import L from "leaflet";
import iconUrl from "leaflet/dist/images/marker-icon.png?url";

// 修复 Vite 环境下 leaflet 默认 marker 图标路径 404 问题
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png?url";
import shadowUrl from "leaflet/dist/images/marker-shadow.png?url";
import {
    MapContainer,
    type MapContainerProps,
    Marker,
    Popup,
    TileLayer,
    useMap,
} from "react-leaflet";

// biome-ignore lint/suspicious/noExplicitAny: leaflet 内部私有方法需要清除
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl });

export { MapContainer, Marker, Popup, TileLayer, useMap };
export type { MapContainerProps };

// 常用瓦片源
export const TILE_SOURCES = {
    /** OpenStreetMap 标准图层 */
    osm: {
        url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    },
} as const;

/**
 * 开箱即用的地图组件，内置 OSM 瓦片与默认 marker 图标修复。
 *
 * 用法:
 *   <AppMap center={[39.9, 116.4]} zoom={12} />
 */
export function AppMap({
    center,
    zoom = 13,
    children,
    ...props
}: MapContainerProps) {
    return (
        <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: "100%", width: "100%" }}
            {...props}
        >
            <TileLayer
                url={TILE_SOURCES.osm.url}
                attribution={TILE_SOURCES.osm.attribution}
            />
            {children}
        </MapContainer>
    );
}
