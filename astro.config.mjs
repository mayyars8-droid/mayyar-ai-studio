// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://mayyar.studio",
  vite: {
    plugins: [tailwindcss()],
  },
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
});
