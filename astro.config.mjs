import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	session: false,
	adapter: cloudflare({ imageService: "compile" }),
	site: "https://seren.dev",
	integrations: [react(), sitemap({ lastmod: new Date() })],
	vite: { plugins: [tailwindcss()] },
	image: { domains: ["avatars.githubusercontent.com"] },
});
