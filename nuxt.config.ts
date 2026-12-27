// https://nuxt.com/docs/api/configuration/nuxt-config
import pkg from './package.json';

export default defineNuxtConfig({
	modules: [
		'@nuxt/eslint',
		'@nuxt/hints',
	],
	devtools: { enabled: true },
	app: {
		head: {
			htmlAttrs: { lang: 'en' },
			meta: [
				{ name: 'color-scheme', content: 'light dark' },
				{ name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' },
				{ name: 'theme-color', content: '#0c1729', media: '(prefers-color-scheme: dark)' },
			],
			link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
		},
	},
	css: ['~/assets/css/base.css'],
	runtimeConfig: {
		storyblokAccessToken: '', // NUXT_STORYBLOK_ACCESS_TOKEN
		public: {
			siteUrl: process.env.BASE_URL || pkg.author.url,
		},
	},
	// Apache serves /not-found for unknown URLs, nothing links to it.
	routeRules: {
		'/not-found': { prerender: true },
	},
	// The pages have no interactive parts, so visitors only get HTML and CSS.
	features: {
		noScripts: 'production',
	},
	compatibilityDate: '2025-07-15',
	eslint: {
		config: {
			stylistic: {
				indent: 'tab',
				quotes: 'single',
				semi: true,
				commaDangle: 'always-multiline',
			},
		},
	},
});
