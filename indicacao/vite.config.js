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
    },
  },
});
