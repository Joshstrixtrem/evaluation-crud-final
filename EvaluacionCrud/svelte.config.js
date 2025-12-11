import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter(),
		alias: {
			'$lib': './src/lib',
			'$components': './src/lib/components',
			'$db': './src/lib/server/db'
		}
	}
};

export default config;