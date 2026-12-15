import assert from 'node:assert/strict';
import { test } from 'node:test';

import { importSrc } from '../scripts/lib/load-src.mjs';

const { filterBlogs, usedTags } = await importSrc('utils/blog-search.js');
const { blogs: realBlogs } = await importSrc('data/blog-previews.jsx');

const blogs = [
	{
		title: 'Supercharging your AI using MCP tools',
		description: 'Connect your agent to the tools where your work lives.',
		keywords: ['mcp', 'ai agents'],
		tags: ['development', 'innovation'],
	},
	{
		title: 'What is a good password?',
		description: 'A password manager helps you stay secure.',
		keywords: ['security'],
		tags: ['education', 'guide'],
	},
	{
		title: 'Moving to Poland',
		description: 'My experience with moving abroad and finding a flat in Warsaw.',
		keywords: ['poland', 'naïve'],
		tags: ['lifestyle'],
	},
	{
		title: 'Self-hosting unlocked',
		description: 'Running services on a Raspberry Pi cluster, with Kubernetes on top.',
		keywords: ['raspberry pi', 'self-hosting'],
		tags: ['development', 'guide'],
	},
	{
		title: 'Kubernetes or a monolith?',
		description: 'Is a single server still enough?',
		keywords: ['monolith'],
		tags: ['development'],
	},
];
const titles = result => result.map(blog => blog.title);

test('an empty query and no tag return every post in their own order', () => {
	assert.deepEqual(filterBlogs(blogs), blogs);
	assert.deepEqual(filterBlogs(blogs, { query: '   ', tag: null }), blogs);
});

test('finds exact matches in the title, keywords and description, case-insensitively', () => {
	assert.equal(titles(filterBlogs(blogs, { query: 'PASSWORD' }))[0], 'What is a good password?');
	assert.equal(titles(filterBlogs(blogs, { query: 'security' }))[0], 'What is a good password?');
	assert.equal(titles(filterBlogs(blogs, { query: 'warsaw' }))[0], 'Moving to Poland');
});

test('finds posts despite a typo', () => {
	assert.equal(titles(filterBlogs(blogs, { query: 'passwrd' }))[0], 'What is a good password?');
	assert.equal(titles(filterBlogs(blogs, { query: 'kuberntes' }))[0], 'Kubernetes or a monolith?');
	assert.equal(titles(filterBlogs(realBlogs, { query: 'agnetic' }))[0], 'Agentic coding, a new layer of abstraction 🤖');
	assert.equal(titles(filterBlogs(realBlogs, { query: 'kuberntes' }))[0], 'The viability of monoliths 🤫');
});

test('ignores accents', () => {
	assert.deepEqual(titles(filterBlogs(blogs, { query: 'naive' })), ['Moving to Poland']);
});

test('returns nothing when nothing matches', () => {
	assert.deepEqual(filterBlogs(blogs, { query: 'zzzqqq' }), []);
	assert.deepEqual(filterBlogs(realBlogs, { query: 'zzzqqq' }), []);
});

test('ranks a title match above a match in the description only', () => {
	assert.deepEqual(titles(filterBlogs(blogs, { query: 'kubernetes' })), ['Kubernetes or a monolith?', 'Self-hosting unlocked']);
});

test('filters by tag, on its own and together with a query', () => {
	assert.deepEqual(titles(filterBlogs(blogs, { tag: 'guide' })), ['What is a good password?', 'Self-hosting unlocked']);
	assert.deepEqual(titles(filterBlogs(blogs, { tag: 'guide', query: 'kubernetes' })), ['Self-hosting unlocked']);
	assert.deepEqual(filterBlogs(blogs, { tag: 'lifestyle', query: 'password' }), []);
});

test('usedTags lists every tag once, alphabetically', () => {
	assert.deepEqual(usedTags(blogs), ['development', 'education', 'guide', 'innovation', 'lifestyle']);
});
