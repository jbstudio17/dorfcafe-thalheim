import { defineConfig } from "vite";
import { resolve } from "node:path";

const root = import.meta.dirname;

export default defineConfig({
  root: ".",
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        impressum: resolve(root, "impressum.html"),
        datenschutz: resolve(root, "datenschutz.html"),
      },
    },
  },
  server: {
    port: 5173,
  },
});
