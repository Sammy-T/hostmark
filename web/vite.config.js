import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter(),
			prerender: { handleMissingId: 'warn' },
			paths: { relative: false }
		})
	],
	css: {
		preprocessorOptions: {
			scss: {
				additionalData: '@use "variables.scss" as *;',
			}
		}
	}
});
