import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === "true" ? "/Progreso_Terraria/" : "/",
  server: {
    watch: {
      ignored: ["**/public/images/**"],
    },
  },
});