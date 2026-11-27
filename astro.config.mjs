// @ts-check
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  integrations: [mdx(), icon({ iconDir: "src/assets/icons" })],
  image: {
    // Tailwind v4 keeps utilities in cascade layers. Astro's unlayered
    // responsive image CSS would beat those utilities, so leave it off.
    responsiveStyles: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
