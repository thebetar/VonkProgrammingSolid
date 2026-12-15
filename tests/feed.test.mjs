import assert from 'node:assert/strict';
import { test } from 'node:test';

import { PUBLIC, importSrc } from '../scripts/lib/load-src.mjs';
import { buildFeed } from '../scripts/lib/feed.mjs';
import { assertWellFormedXml } from './helpers/xml.mjs';

const { blogs } = await importSrc('data/blogs.jsx');
const { shareImage } = await importSrc('utils/share-image.js');
const feed = buildFeed(blogs, { publicDir: PUBLIC, shareImage });
const items = feed.match(/<item>[\s\S]*?<\/item>/g) || [];

test('the feed is well-formed RSS 2.0', () => {
	assertWellFormedXml(feed);
	assert.match(feed, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<rss version="2.0"/);
	assert.match(feed, /<atom:link href="https:\/\/vonkprogramming.nl\/feed.xml" rel="self" type="application\/rss\+xml" \/>/);
});

test('the feed has one item per blog, newest first', () => {
	assert.equal(items.length, blogs.length);
	const dates = items.map(item => new Date(item.match(/<pubDate>([^<]+)<\/pubDate>/)[1]).getTime());
	assert.deepEqual(dates, [...dates].sort((a, b) => b - a));
});

test('every blog is in the feed with an absolute link, date and its tags', () => {
	for (const blog of blogs) {
		const url = `https://vonkprogramming.nl${blog.link}`;
		const item = items.find(i => i.includes(`<link>${url}</link>`));
		assert.ok(item, `${blog.link} is not in the feed`);
		assert.match(item, new RegExp(`<guid isPermaLink="true">${url}</guid>`));
		assert.ok(item.includes(`<pubDate>${new Date(`${blog.date}T12:00:00Z`).toUTCString()}</pubDate>`), `${blog.link} date`);
		blog.tags.forEach(tag => assert.ok(item.includes(`<category>${tag}</category>`), `${blog.link} misses ${tag}`));
	}
});

test('special characters are escaped', () => {
	const xml = buildFeed(
		[{ title: 'Tips & "tricks"', description: "It's a <b>bold</b> & odd one", date: '2026-01-01', link: '/blogs/x', tags: ['guide'] }],
		{ publicDir: PUBLIC, shareImage },
	);
	assertWellFormedXml(xml);
	assert.ok(xml.includes('<title>Tips &amp; &quot;tricks&quot;</title>'));
	// markup in a description is dropped, like the app does for meta descriptions
	assert.ok(xml.includes('<description>It&#39;s a bold &amp; odd one</description>'));
});
