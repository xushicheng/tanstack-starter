import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import TurboConsole from "unplugin-turbo-console/vite";
import { defineConfig, loadEnv } from "vite";

const config = defineConfig(({ mode }) => {
    // 根据当前工作目录中的 `mode` 加载 .env 文件
    // 设置第三个参数为 '' 来加载所有环境变量，而不管是否有
    // `VITE_` 前缀。
    const env = loadEnv(mode, process.cwd(), "");
    
    return {
        resolve: { tsconfigPaths: true },
        plugins: [
            devtools(),
            tailwindcss(),
            tanstackStart(),
            react(),
            babel({
                presets: [ reactCompilerPreset() ],
            }),
            TurboConsole({
                // 高亮：根据系统主题自动适配亮/暗色
                highlight: { themeDetect: true },
                // 点击日志定位到编辑器对应位置
                launchEditor: true,
            }),
        ],
        server: {
            port: 3020,
            // 允许跨域
            cors: true,
            // 监听所有地址
            host: true,
            // 服务启动时是否自动打开浏览器
            open: false,
            // 自定义代理规则
            proxy: {
                "/whcsfz": {
                    changeOrigin: true,
                    rewrite: (path: string) => path.replace(/^\/whcsfz/, ""),
                    target: env.VITE_API_URL,
                },
            },
            // 预热文件以提前转换和缓存结果，降低启动期间的初始页面加载时长并防止转换瀑布
            warmup: {
                clientFiles: [ "src/{pages,components}/*" ],
            },
        },
    }
});

export default config;
