import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),

	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		paths: {
			base: '/croco-plus-boutique'
		},
		prerender: {
			entries: [
				'/',
				'/boutique',
				'/blog',
				'/contact',
				'/produit/1',
				'/produit/2',
				'/produit/3',
				'/produit/4',
				'/produit/5',
				'/produit/6',
				'/produit/7',
				'/produit/8',
				'/produit/9',
				'/produit/10',
				'/produit/11',
				'/produit/12',
				'/article/tendances-polo-ete-2026',
				'/article/choisir-polo-parfait-homme',
				'/article/collection-femme-printemps-ete',
				'/article/mode-enfant-style-confort',
				'/article/histoire-polo-rene-lacoste'
			],
			handleHttpError: 'warn'
		}
	}
};

export default config;
