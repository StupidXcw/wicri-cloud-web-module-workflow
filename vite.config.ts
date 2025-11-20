import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vite.dev/config/
export default defineConfig({
  root: process.cwd(),
  plugins: [vue()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    open: true, // 自动打开浏览器
    proxy: {
      // 接口代理
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api/, ""),
      },
    },
  },
});
