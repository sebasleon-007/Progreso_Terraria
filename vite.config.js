import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === "true" ? "/PaginaXD/" : "/",
  server: {
    watch: {
      ignored: ["**/public/images/**"],
    },
  },
});