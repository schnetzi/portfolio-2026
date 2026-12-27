export const usePageSeo = (title: string, description: string) => {
	const { siteUrl } = useRuntimeConfig().public;
	const absolute = (path: string) => new URL(path, siteUrl).href;

	// Apache serves the generated folders with a trailing slash and redirects everything else.
	const url = absolute(useRoute().path.replace(/\/?$/, '/'));

	useHead({
		title,
		link: [{ rel: 'canonical', href: url }],
	});

	useSeoMeta({
		description,
		ogType: 'website',
		ogSiteName: authorName,
		ogUrl: url,
		ogTitle: title,
		ogDescription: description,
		ogImage: absolute('/share.png'),
		ogImageType: 'image/png',
		ogImageWidth: 1200,
		ogImageHeight: 630,
		ogImageAlt: title,
		twitterCard: 'summary_large_image',
	});
};
