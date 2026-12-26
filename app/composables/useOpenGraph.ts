import type { OpenGraph } from '~~/types/types/100825/storyblok-components';

export const useOpenGraph = (blok: Ref<OpenGraph | undefined>, pageTitle?: Ref<string>) => {
	const route = useRoute();
	const { siteUrl } = useRuntimeConfig().public;

	// Apache serves the generated folders with a trailing slash and redirects everything else.
	const url = computed(() => new URL(route.path.replace(/\/?$/, '/'), siteUrl).href);
	const image = computed(() => transformImage(blok.value?.image?.filename, '600x600/filters:format(jpeg)'));
	const imageAlt = computed(() => blok.value?.image?.alt || blok.value?.image?.name);

	useHead({
		...(pageTitle && { title: pageTitle }),
		link: [{ rel: 'canonical', href: url }],
	});

	useSeoMeta({
		description: () => blok.value?.description,
		ogType: pageTitle ? 'website' : 'profile',
		ogUrl: url,
		ogTitle: () => pageTitle?.value ?? blok.value?.title,
		ogDescription: () => blok.value?.description,
		ogImage: () => image.value || undefined,
		ogImageType: 'image/jpeg',
		ogImageWidth: 600,
		ogImageHeight: 600,
		ogImageAlt: imageAlt,
		twitterCard: 'summary',
		twitterSite: () => blok.value?.twitter_handle,
		twitterCreator: () => blok.value?.twitter_handle,
	});
};
