import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  optimizeDeps: {
    include: ["gsap", "gsap/ScrollTrigger"],
  },
  build: {
    rollupOptions: {
      outDir: "dist",
      emptyOutDir: false,
      external: [],
    },
  },
  server: {
    port: 5173,
    host: true,
    strictPort: true,
    proxy: {
      "/v1/api": {
        target: "http://localhost:1001",
        changeOrigin: true,
        secure: false,
      },
      // Proxy somente do painel /admin (não /admin/login que agora é SPA)
      // Se futuramente movermos o painel também para React, remover este proxy.
      "/admin": {
        target: "http://localhost:1001",
        changeOrigin: true,
        secure: false,
        bypass(req) {
          // Deixa apenas GET /admin/login para o Vite (SPA).
          // POST /admin/login precisa ser encaminhado ao backend para autenticação.
          try {
            const isLoginPath = req.url && (req.url.startsWith("/admin/login") || req.url === "/admin" || req.url.startsWith("/admin?"));
            const isGet = req.method && req.method.toUpperCase() === "GET";
            if (isLoginPath && isGet) return req.url; // não proxy GET (serve SPA)
          } catch (e) {
            /* ignore */
          }
          return undefined; // segue proxy normal
        },
      },
      // Opcional: healthcheck direto
      "/health": {
        target: "http://localhost:1001",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
