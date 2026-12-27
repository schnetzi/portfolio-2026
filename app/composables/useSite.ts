type Item<T> = T & { _uid: string };

export type Project = Item<{
	title: string;
	years: string;
	stack: string;
	problem: string;
	work: string;
	details: string; // one bullet point per line
	result: string;
	has_calendar: boolean;
}>;

type Site = {
	role: string;
	city: string;
	email: string;
	linkedin: string;
	github: string;
	description: string;
	heading: string;
	intro: string;
	projects: Project[];
	jobs: Item<{ period: string; title: string; company: string; text: string }>[];
	side_projects: Item<{ title: string; text: string; url: string }>[];
	skills: Item<{ group: string; items: string }>[];
	education: Item<{ period: string; title: string; place: string }>[];
	contact_heading: string;
	imprint_address: string;
	privacy: Item<{ title: string; text: string }>[];
};

/** All texts of the site, from the story "portfolio". Drafts in development, published content in a generated site. */
export const useSite = async () => {
	const token = useRuntimeConfig().storyblokAccessToken;

	const { data } = await useAsyncData('site', async () => {
		const { story } = await $fetch<{ story: { content: Site } }>('https://api.storyblok.com/v2/cdn/stories/portfolio', {
			query: { token, version: import.meta.dev ? 'draft' : 'published', cv: Date.now() },
		});

		return story.content;
	});

	if (!data.value) {
		throw createError({ statusCode: 500, statusMessage: 'Storyblok returned no content', fatal: true });
	}

	return data.value;
};
