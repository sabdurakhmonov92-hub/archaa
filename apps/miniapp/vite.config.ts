import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5199,
    strictPort: true,
    host: "0.0.0.0",
    proxy: {
      "/api": {
        target: process.env.VITE_API_URL || "http://127.0.0.1:3001",
        changeOrigin: true,
      },
      "/v1": {
        target: process.env.VITE_API_URL || "http://127.0.0.1:3000",
        changeOrigin: true,
      },
      "/cards": {
        target: process.env.VITE_RENDERER_URL || "http://127.0.0.1:3005",
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith("/data/questionBank.ts")) return "questions";
          if (id.includes("/node_modules/")) return "vendor";
        },
      },
    },
  },
});
