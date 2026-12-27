import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// Rules for everything that gets published, see design.md.
const forbidden = [
	/\+43|\btel:|telephone/i,
	/open to work|looking for a new role|\bavailable for\b/i,
	/healthcare software|passionate|passion\b/i,
	/twitter\.com|a\.storyblok\.com|googletagmanager/i,
];

const files = ['app', 'public', '.output/public'].flatMap((folder) => {
	try {
		return readdirSync(folder, { recursive: true, encoding: 'utf8' }).map(file => `${folder}/${file}`);
	}
	catch {
		return []; // .output only exists after a build
	}
}).filter(file => /\.(vue|ts|html|json|js|css|xml|txt)$/.test(file));

test('published content follows the content rules', () => {
	assert.ok(files.length > 10);

	for (const file of files) {
		const content = readFileSync(file, 'utf8');

		for (const rule of forbidden) {
			assert.doesNotMatch(content, rule, file);
		}
	}
});
