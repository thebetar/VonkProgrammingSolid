import assert from 'node:assert/strict';
import { test } from 'node:test';

import { importSrc } from '../scripts/lib/load-src.mjs';

const { relatedPosts } = await importSrc('utils/related-posts.js');
const { blogs } = await importSrc('data/blogs.jsx');

const post = (link, date, tags = [], keywords = []) => ({ link, date, tags, keywords });
const links = posts => posts.map(p => p.link);

test('leaves out the current post and posts that share nothing', () => {
	const current = post('/blogs/a', '2026-01-01', ['development'], ['ai']);
	const all = [current, post('/blogs/b', '2026-01-02', ['career'], ['notes'])];
	assert.deepEqual(relatedPosts(current, all), []);
});

test('ranks by shared keywords (double) and shared tags', () => {
	const current = post('/blogs/a', '2026-01-01', ['development', 'innovation'], ['ai', 'mcp', 'agents']);
	const all = [
		current,
		post('/blogs/two-tags', '2026-01-05', ['development', 'innovation'], []), // 2
		post('/blogs/one-keyword-one-tag', '2026-01-04', ['development'], ['mcp']), // 3
		post('/blogs/two-keywords', '2026-01-03', [], ['ai', 'agents']), // 4
		post('/blogs/one-tag', '2026-01-06', ['innovation'], []), // 1
	];
	assert.deepEqual(links(relatedPosts(current, all)), ['/blogs/two-keywords', '/blogs/one-keyword-one-tag', '/blogs/two-tags']);
});

test('breaks ties with the newer post first and returns at most `limit` posts', () => {
	const current = post('/blogs/a', '2026-01-01', ['guide']);
	const all = [
		post('/blogs/old', '2024-03-01', ['guide']),
		post('/blogs/new', '2026-06-01', ['guide']),
		post('/blogs/mid', '2025-03-01', ['guide']),
		post('/blogs/oldest', '2023-03-01', ['guide']),
	];
	assert.deepEqual(links(relatedPosts(current, all)), ['/blogs/new', '/blogs/mid', '/blogs/old']);
	assert.deepEqual(links(relatedPosts(current, all, 1)), ['/blogs/new']);
});

test('matches keywords without regard to case or surrounding spaces', () => {
	const current = post('/blogs/a', '2026-01-01', [], ['Raspberry Pi']);
	const all = [post('/blogs/b', '2026-01-01', [], [' raspberry pi '])];
	assert.deepEqual(links(relatedPosts(current, all)), ['/blogs/b']);
});

test('copes with posts without keywords', () => {
	const current = post('/blogs/a', '2026-01-01', ['career']);
	delete current.keywords;
	const other = post('/blogs/b', '2026-01-01', ['career']);
	delete other.keywords;
	assert.deepEqual(links(relatedPosts(current, [other])), ['/blogs/b']);
});

test('every real post gets between 1 and 3 related posts, never itself', () => {
	for (const blog of blogs) {
		const related = relatedPosts(blog, blogs);
		assert.ok(related.length >= 1 && related.length <= 3, `${blog.link} has ${related.length} related posts`);
		assert.ok(!links(related).includes(blog.link));
	}
});
