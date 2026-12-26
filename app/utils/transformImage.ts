export const transformImage = (image: string | null | undefined, option: string): string =>
	image && option ? `${image}/m/${option}` : '';
