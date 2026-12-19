import { defineConfig } from "vite";

export default defineConfig({
  envPrefix: "REACT_APP_",
  server: { port: 3000, strictPort: true },
  build: { outDir: "build" },
});
