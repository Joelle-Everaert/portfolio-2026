// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://joelle-everaert.com",
  server: { port: 2205 },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [react()],

  // Self-hosted at build time, so no render-blocking request to Google Fonts.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Unbounded",
      cssVariable: "--font-unbounded",
      weights: [400, 500, 600],
      styles: ["normal"],
    },
    {
      provider: fontProviders.google(),
      name: "Manrope",
      cssVariable: "--font-manrope",
      weights: [400, 500, 600],
      styles: ["normal"],
      fallbacks: ["system-ui", "sans-serif"],
    },
  ],
});
