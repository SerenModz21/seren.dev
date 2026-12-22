import * as entrypoint from "@astrojs/cloudflare/entrypoints/server" with { type: "cf-worker" };
import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "seren-dev",
		compatibilityDate: "2026-12-22", // "2026-03-12"
		entrypoint,
		workersDev: false,
		previewUrls: true,
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "404-page",
		},
		env: {
			GITHUB_CACHE: bindings.kv({
				id: "b87e2121a26a4e86a055d031a0a4bb2d",
			}),
		},
	},
});
