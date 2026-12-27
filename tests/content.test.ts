import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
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

const homepage = '.output/public/index.html';

test('the generated homepage has no scripts', { skip: !existsSync(homepage) }, () => {
	for (const [tag] of readFileSync(homepage, 'utf8').matchAll(/<script\b[^>]*>/g)) {
		assert.match(tag, /type="(speculationrules|application\/ld\+json)"/);
	}
});

// Fails when a project was recreated in Storyblok and its id in WorkProject.vue no longer matches, or when ids are mixed up.
test('every figure belongs to its project', { skip: !existsSync(homepage) }, () => {
	const projects = readFileSync(homepage, 'utf8').split('<article').slice(1).map(html => html.split('</article>')[0]!);
	const figures = { OnboardingFigure: /portal/i, BookingCalendar: /booking/i, RedactionFigure: /AI data/i };

	for (const [figure, title] of Object.entries(figures)) {
		const matches = projects.filter(html => html.includes(`class="${figure}`));

		assert.equal(matches.length, 1, `${figure} is on ${matches.length} projects`);
		assert.match(matches[0]!.match(/<h3[^>]*>(.*?)<\/h3>/)![1]!, title, `${figure} is on the wrong project`);
	}
});
