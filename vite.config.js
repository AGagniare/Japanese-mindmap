import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// `base` must match your GitHub Pages repo name so assets resolve at
// https://<user>.github.io/<repo>/
export default defineConfig({
  plugins: [react()],
  base: "/Japanese-mindmap/",
});
