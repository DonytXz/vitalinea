import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/vitalinea/",
  plugins: [react()],
  resolve: {
    alias: {
      app: fileURLToPath(new URL("./src/app", import.meta.url)),
      assets: fileURLToPath(new URL("./src/assets", import.meta.url)),
      data: fileURLToPath(new URL("./src/data", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
  },
});
