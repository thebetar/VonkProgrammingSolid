import assert from 'node:assert/strict';
import { test } from 'node:test';

import { blogPostContent, nowContent, pageContent, projectList, timeline } from '../scripts/lib/page-content.mjs';

const formatDate = date => `formatted ${date}`;

test('blog post content escapes the text and links back to the blog', () => {
	const html = blogPostContent(
		{ title: 'Tips & "tricks"', description: '  A "post"\n\t with spaces ', date: '2026-01-02', tags: ['guide'], link: '/blogs/x' },
		formatDate,
	);
	assert.ok(html.includes('<h1>Tips &amp; &quot;tricks&quot;</h1>'));
	assert.ok(html.includes('<p>A &quot;post&quot; with spaces</p>'));
	assert.ok(html.includes('<time datetime="2026-01-02">formatted 2026-01-02</time>'));
	assert.ok(html.includes('<a href="/blogs">See all blogs</a>'));
	assert.ok(html.includes('<nav aria-label="Main">'));
});

test('page content starts with the nav, title and description', () => {
	const html = pageContent({ title: 'Projects', description: 'All projects' }, '<p>body</p>');
	assert.match(html, /^<nav aria-label="Main">[\s\S]*<\/nav>\n<h1>Projects<\/h1>\n<p>All projects<\/p>\n<p>body<\/p>$/);
});

test('projects list their source and live links', () => {
	const html = projectList([{ title: 'A', description: 'd', githubUrl: 'https://github.com/a', liveUrl: 'https://a.nl' }]);
	assert.ok(html.includes('<h2>A</h2>'));
	assert.ok(html.includes('<a href="https://github.com/a">Source code</a> | <a href="https://a.nl">Live version</a>'));
});

test('timeline entries show role, dates, location and website', () => {
	const html = timeline(
		[{ name: 'Lab', title: 'Engineer', startDate: '2020', endDate: 'Now', location: 'Utrecht', description: ['One', 'Two'], link: 'https://www.lab.nl/' }],
		'h3',
	);
	assert.ok(html.includes('<h3>Lab</h3><p>Engineer | 2020 – Now | Utrecht</p><p>One</p><p>Two</p><p><a href="https://www.lab.nl/">lab.nl</a></p>'));
});

test('the now page shows the last updated date and every item', () => {
	const html = nowContent({ updated: '2026-12-15', items: [{ title: 'T', description: 'D', link: '/blogs', linkLabel: 'Read' }] }, formatDate);
	assert.ok(html.startsWith('<p>Last updated <time datetime="2026-12-15">formatted 2026-12-15</time></p>'));
	assert.ok(html.includes('<h2>T</h2><p>D</p><p><a href="/blogs">Read</a></p>'));
});
