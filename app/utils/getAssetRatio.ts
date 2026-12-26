// Storyblok puts the original size into the path: /f/<space>/<width>x<height>/<hash>/<name>
export const getAssetRatio = (filename: string | null | undefined) => {
	const [, width, height] = filename?.match(/\/f\/\d+\/(\d+)x(\d+)\//) ?? [];

	return Number(width) && Number(height) ? Number(width) / Number(height) : undefined;
};
