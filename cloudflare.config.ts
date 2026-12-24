import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'coding-puzzles',
		compatibilityDate: '2026-11-10',

		domains: [{ hostname: 'puzzles.maxlarsson.dev', production: true, previews: false }],
		previewUrls: true,

		assets: {
			notFoundHandling: '404-page'
		}
	}
});
