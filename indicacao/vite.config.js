import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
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
      // Ensure gsap plugins aren't treeshaken accidentally
      external: [],
    },
  },
  server: {
    port: 5173,
    host: true,
    strictPort: true,
    proxy: {
      "/v1": {
        target: "http://localhost:1001", // porta do seu backend
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
