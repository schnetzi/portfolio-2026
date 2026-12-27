type Bridge = { on: (events: string[], callback: () => void) => void };

// Shows saved changes in the preview of the Storyblok editor. Generated sites have no scripts, so this only runs in development.
export default defineNuxtPlugin(() => {
	if (!import.meta.dev || window.parent === window) {
		return;
	}

	const script = document.createElement('script');
	script.src = 'https://app.storyblok.com/f/storyblok-v2-latest.js';
	script.onload = () => {
		const { StoryblokBridge } = window as unknown as { StoryblokBridge: new () => Bridge };
		new StoryblokBridge().on(['change', 'published'], () => location.reload());
	};
	document.head.append(script);
});
