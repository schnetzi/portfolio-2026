import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getAssetRatio } from '../app/utils/getAssetRatio.ts';
import { toMonthAndYear } from '../app/utils/toMonthAndYear.ts';
import { toParagraphs } from '../app/utils/toParagraphs.ts';
import { transformImage } from '../app/utils/transformImage.ts';

const image = 'https://a.storyblok.com/f/100825/1200x600/f48e2f74b4/photo.jpg';

test('getAssetRatio reads the size from the path', () => {
	assert.equal(getAssetRatio(image), 2);
	assert.equal(getAssetRatio('https://a.storyblok.com/f/100825/x/198c3f3a2d/email.svg'), undefined);
	assert.equal(getAssetRatio(null), undefined);
});

test('transformImage appends the image service options', () => {
	assert.equal(transformImage(image, '600x600'), `${image}/m/600x600`);
	assert.equal(transformImage(null, '600x600'), '');
});

test('toMonthAndYear formats Storyblok dates', () => {
	assert.equal(toMonthAndYear('2023-03-01 00:00'), '03/2023');
	assert.equal(toMonthAndYear(''), '');
});

test('toParagraphs splits on line breaks and drops empty lines', () => {
	assert.deepEqual(toParagraphs('One.\nTwo.\r\n\r\nThree.\n'), ['One.', 'Two.', 'Three.']);
	assert.deepEqual(toParagraphs(undefined), []);
});
