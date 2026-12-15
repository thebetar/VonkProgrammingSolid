import assert from 'node:assert/strict';
import { test } from 'node:test';

import { importSrc } from '../scripts/lib/load-src.mjs';

const { filterBlogs, usedTags } = await importSrc('utils/blog-search.js');

const blogs = [
	{ title: 'Supercharging your AI using MCP tools', description: 'Connect your agent.', keywords: ['mcp', 'ai agents'], tags: ['development', 'innovation'] },
	{ title: 'What is a good password?', description: 'A password manager helps.', keywords: ['security'], tags: ['education', 'guide'] },
	{ title: 'Moving to Poland', description: 'My experience with moving abroad.', keywords: ['poland', 'naïve'], tags: ['lifestyle'] },
];
const titles = result => result.map(blog => blog.title);

test('an empty query and no tag return every post', () => {
	assert.equal(filterBlogs(blogs).length, 3);
	assert.equal(filterBlogs(blogs, { query: '   ', tag: null }).length, 3);
});

test('searches title, description and keywords, case-insensitively', () => {
	assert.deepEqual(titles(filterBlogs(blogs, { query: 'PASSWORD' })), ['What is a good password?']);
	assert.deepEqual(titles(filterBlogs(blogs, { query: 'abroad' })), ['Moving to Poland']);
	assert.deepEqual(titles(filterBlogs(blogs, { query: 'security' })), ['What is a good password?']);
});

test('every word of the query has to match', () => {
	assert.deepEqual(titles(filterBlogs(blogs, { query: 'mcp agent' })), ['Supercharging your AI using MCP tools']);
	assert.deepEqual(filterBlogs(blogs, { query: 'mcp poland' }), []);
});

test('ignores accents', () => {
	assert.deepEqual(titles(filterBlogs(blogs, { query: 'naive' })), ['Moving to Poland']);
});

test('filters by tag, also together with a query', () => {
	assert.deepEqual(titles(filterBlogs(blogs, { tag: 'guide' })), ['What is a good password?']);
	assert.deepEqual(filterBlogs(blogs, { tag: 'guide', query: 'mcp' }), []);
});

test('usedTags lists every tag once, alphabetically', () => {
	assert.deepEqual(usedTags(blogs), ['development', 'education', 'guide', 'innovation', 'lifestyle']);
});
