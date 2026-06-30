# One Map Template

基于 TanStack Start 的地图应用脚手架模板。开箱即用地集成了一套现代前端技术栈与"一张图"场景常用的地图 / 请求 / 状态 / 样式能力，适合作为一张图类公众端项目的起点。

## 技术栈

| 类别 | 选型 |
|------|------|
| 框架 | TanStack Start (React 19) · 文件路由 |
| 构建 | Vite 8 |
| 语言 | TypeScript |
| 样式 | Tailwind CSS 4 · tw-animate-css · tailwind-merge + clsx |
| 数据 | TanStack React Query · helux |
| 工具 | ofetch · ahooks · es-toolkit · date-fns · zod |
| 地图 | Leaflet + react-leaflet |
| 图标 | Iconify (@iconify/react) · lucide-react |
| 代码规范 | Biome |
| 测试 | Vitest + Testing Library |
| 包管理 | Bun |

## 快速开始

点击本仓库右上角 **Use this template → Create a new repository** 生成你自己的仓库，然后：

```bash
git clone <你的仓库地址>
cd <你的项目目录>
bun install
bun --bun run dev          # http://localhost:3000
```

## 环境变量

复制 `.env.example` 为 `.env` 并按需填写：

```bash
cp .env.example .env
```

| 变量 | 说明 |
|------|------|
| `VITE_APP_TITLE` | 应用名称（显示在浏览器标签等处） |
| `VITE_API_BASE_URL` | API 基础地址，默认 `/api` |
| `VITE_MAP_TILE_URL` | 自托管地图瓦片地址，留空使用默认 OSM |
| `VITE_MAP_TOKEN` | 使用 Mapbox / 高德 / 腾讯等服务时的 token |

## 常用脚本

```bash
bun --bun run dev              # 启动开发服务器
bun --bun run build            # 生产构建
bun --bun run preview          # 预览构建产物
bun --bun run test             # 运行测试
bun --bun run typecheck        # 类型检查 (tsc --noEmit)
bun --bun run generate-routes  # 生成路由树 (tsr generate)
bun --bun run format           # Biome 格式化
bun --bun run lint             # Biome lint
bun --bun run check            # Biome check (format + lint)
```

## 目录结构

```
src/
├── routes/            # 文件路由（TanStack Router）
│   ├── __root.tsx     # 根布局
│   └── index.tsx      # 首页
├── lib/               # 通用工具
│   ├── cn.ts          # className 合并 (clsx + tailwind-merge)
│   ├── icon.tsx       # Iconify 图标封装
│   ├── map.tsx        # 地图组件封装
│   ├── query.ts       # React Query 配置
│   └── date.ts        # 日期工具
├── store/             # 全局状态 (helux)
├── styles/            # 全局样式
│   ├── global.css     # Tailwind 入口
│   └── harmony-os.css # 鸿蒙字体/样式
├── router.tsx         # 路由实例
└── routeTree.gen.ts   # 自动生成的路由树（勿手改）
```

路径别名：`@/*` 映射到 `./src/*`。

## 移除 Tailwind（可选）

如果你不需要 Tailwind：

1. 删除 `src/routes/` 下的演示页面
2. 将 `src/styles/global.css` 中的 Tailwind 引入替换为自己的样式
3. 在 `vite.config.ts` 的 plugins 中移除 `tailwindcss()`
4. 卸载依赖：`bun remove @tailwindcss/vite tailwindcss`

## 路由

本项目使用 [TanStack Router](https://tanstack.com/router) 的文件路由。在 `src/routes/` 下新增文件即可创建路由，路由树由 `tsr generate` 自动生成到 `src/routeTree.gen.ts`（勿手改）。

根布局位于 `src/routes/__root.tsx`，其中的内容会出现在所有路由上。

## License

MIT
