import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

import { PUBLIC, importSrc } from '../scripts/lib/load-src.mjs';
import { STATIC_ROUTES, buildSitemap } from '../scripts/lib/sitemap.mjs';
import { assertWellFormedXml } from './helpers/xml.mjs';

const { blogs } = await importSrc('data/blogs.jsx');
const { now } = await importSrc('data/now.jsx');
const sitemap = buildSitemap(blogs, { nowUpdated: now.updated });
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);

test('the sitemap is well-formed and has no duplicate URLs', () => {
	assertWellFormedXml(sitemap);
	assert.equal(new Set(locs).size, locs.length);
});

test('the sitemap contains every blog with its date as lastmod', () => {
	for (const blog of blogs) {
		const entry = sitemap.match(new RegExp(`<loc>https://vonkprogramming.nl${blog.link}</loc>\\s*<lastmod>([^<]+)</lastmod>`));
		assert.ok(entry, `${blog.link} is not in the sitemap`);
		assert.equal(entry[1], blog.dateModified || blog.date);
	}
});

test('the sitemap contains every static page, /now with its last updated date', () => {
	STATIC_ROUTES.forEach(route => assert.ok(locs.includes(`https://vonkprogramming.nl${route.loc}`), route.loc));
	assert.match(sitemap, new RegExp(`<loc>https://vonkprogramming.nl/now</loc>\\s*<lastmod>${now.updated}</lastmod>`));
});

test('public/sitemap.xml is up to date (run npm run generate-sitemap)', () => {
	assert.equal(fs.readFileSync(path.join(PUBLIC, 'sitemap.xml'), 'utf8'), sitemap);
});
