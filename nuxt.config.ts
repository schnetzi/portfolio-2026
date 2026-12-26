// https://nuxt.com/docs/api/configuration/nuxt-config
import pkg from './package.json';

const authorName = pkg.author.name;
const profession = 'Web Developer';
const title = `${authorName} - ${profession}`;
const language = `en`;

export default defineNuxtConfig({
	modules: [
		'@nuxt/eslint',
		'@nuxt/fonts',
		'@nuxt/hints',
		'@nuxt/image',
		'nuxt-svgo',
		[
			'@storyblok/nuxt',
			{
				accessToken: process.env.NUXT_STORYBLOK_ACCESS_TOKEN,
				apiOptions: {
					region: 'eu',
				},
			},
		],
	],
	devtools: { enabled: true },
	app: {
		head: {
			title,
			htmlAttrs: {
				lang: language,
			},
			meta: [
				{ name: 'keywords', content: pkg.keywords ? pkg.keywords.join(',') : '' },
				{ name: 'theme-color', content: '#142542' },
				{ name: 'robots', content: 'index, nofollow' },

				{ property: 'profile:first_name', content: 'Paul' },
				{ property: 'profile:last_name', content: 'Schnetzinger' },
				{ property: 'profile:gender', content: 'male' },
			],
			link: [
				{
					rel: 'icon',
					type: 'image/x-icon',
					href: '/favicon.ico',
				},
			],
		},
	},
	css: [
		'~/assets/scss/base.scss',
		'~/assets/scss/layout.scss',
	],
	runtimeConfig: {
		public: {
			siteUrl: process.env.BASE_URL || pkg.author.url,
		},
	},
	// Apache serves this page for unknown URLs. Scripts would replace it with the route of the unknown URL.
	routeRules: {
		'/not-found': { prerender: true, noScripts: true },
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
	fonts: {
		defaults: {
			weights: [400, 900],
			styles: ['normal'],
			subsets: ['latin'],
		},
		families: [
			{ name: 'Lato', provider: 'google', preload: true },
			{ name: 'Source Code Pro', provider: 'google', weights: [400] },
		],
	},
	image: {
		provider: 'storyblok',
		storyblok: {
			baseURL: 'https://a.storyblok.com',
		},
	},
	svgo: {
		autoImportPath: './assets/img/',
	},
});
