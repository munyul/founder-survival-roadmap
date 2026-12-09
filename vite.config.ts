import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://munyul.github.io/founder-survival-roadmap/
export default defineConfig({
  base: "/founder-survival-roadmap/",
  plugins: [react()],
});
