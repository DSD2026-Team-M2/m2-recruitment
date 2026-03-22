import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  // GitHub Pages project sites are served from /<repo>/ in production.
  // We keep local dev at "/" so local learning and development stay straightforward.
  base: command === "serve" ? "/" : "/m2-recruitment/",
  plugins: [react()],
}));
