// Descriptions come from a plain textarea, every line is meant as its own paragraph.
export const toParagraphs = (text: string | undefined) =>
	text?.split(/\n+/).map(line => line.trim()).filter(Boolean) ?? [];
