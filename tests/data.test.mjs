// Checks the content data the site is built from: blogs, their content files and images,
// project thumbnails and the featured subsets.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

import { PUBLIC, SRC, importSrc } from '../scripts/lib/load-src.mjs';
import { cleanText } from '../scripts/lib/text.mjs';

const { blogs } = await importSrc('data/blogs.jsx');
const { blogs: previews } = await importSrc('data/blog-previews.jsx');
const { blogs: featuredPreviews } = await importSrc('data/featured-blog-previews.jsx');
const { BlogTags } = await importSrc('data/blog-tags.jsx');
const { projects } = await importSrc('data/projects.jsx');
const { projects: featuredProjects } = await importSrc('data/featured-projects.jsx');
const { shareImage } = await importSrc('utils/share-image.js');

const CONTENT_DIR = path.join(SRC, 'data/blog-content');
const publicFile = url => path.join(PUBLIC, url);
const slugOf = blog => blog.link.replace('/blogs/', '');
const duplicates = values => values.filter((value, index) => values.indexOf(value) !== index);

test('there are blogs', () => {
	assert.ok(blogs.length > 0);
});

test('every blog has a unique numeric id', () => {
	blogs.forEach(blog => assert.ok(Number.isInteger(blog.id), `id of ${blog.link} is not an integer`));
	assert.deepEqual(duplicates(blogs.map(blog => blog.id)), []);
});

test('every blog has a unique /blogs/<slug> link', () => {
	blogs.forEach(blog => assert.match(blog.link, /^\/blogs\/[a-z0-9]+(-[a-z0-9]+)*$/, `bad link for id ${blog.id}`));
	assert.deepEqual(duplicates(blogs.map(blog => blog.link)), []);
});

test('every blog date (and dateModified) is a real YYYY-MM-DD date', () => {
	for (const blog of blogs) {
		for (const date of [blog.date, blog.dateModified].filter(Boolean)) {
			assert.match(date, /^\d{4}-\d{2}-\d{2}$/, `${blog.link}: ${date}`);
			// new Date() rolls 2026-02-30 over to March, so compare the round trip
			assert.equal(new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10), date, `${blog.link}: ${date}`);
		}
	}
});

test('every blog has a title, description, keywords and known tags', () => {
	const knownTags = Object.values(BlogTags);
	for (const blog of blogs) {
		assert.ok(blog.title?.trim(), `${blog.link} has no title`);
		assert.ok(blog.description?.trim(), `${blog.link} has no description`);
		assert.ok(Array.isArray(blog.keywords) && blog.keywords.length > 0, `${blog.link} has no keywords`);
		assert.ok(blog.tags.length > 0, `${blog.link} has no tags`);
		blog.tags.forEach(tag => assert.ok(knownTags.includes(tag), `${blog.link} has unknown tag ${tag}`));
	}
});

test('every blog has a content file, and every content file a blog', () => {
	const files = fs.readdirSync(CONTENT_DIR).filter(file => file.endsWith('.jsx'));
	const slugs = blogs.map(slugOf);

	slugs.forEach(slug => assert.ok(files.includes(`${slug}.jsx`), `missing src/data/blog-content/${slug}.jsx`));
	files.forEach(file => assert.ok(slugs.includes(file.replace('.jsx', '')), `${file} has no entry in blogs.jsx`));
});

test('every blog image exists in public/, with a .jpg copy for link previews', () => {
	for (const blog of blogs.filter(b => b.image)) {
		assert.ok(fs.existsSync(publicFile(blog.image)), `${blog.link}: ${blog.image} does not exist`);
		assert.ok(fs.existsSync(publicFile(shareImage(blog.image))), `${blog.link}: ${shareImage(blog.image)} does not exist`);
	}
	assert.ok(fs.existsSync(publicFile(shareImage(undefined))), 'the default share image does not exist');
});

test('blog-previews.jsx matches blogs.jsx', () => {
	// The descriptions are indented template literals, so compare the text and not the whitespace
	const pick = ({ id, title, description, date, link, tags, keywords }) => ({
		id,
		title,
		description: cleanText(description),
		date,
		link,
		tags,
		keywords,
	});
	assert.deepEqual(previews.map(pick), blogs.map(pick));
});

test('featured blog previews match their blog', () => {
	for (const preview of featuredPreviews) {
		const blog = blogs.find(b => b.id === preview.id);
		assert.ok(blog, `featured blog ${preview.id} is not in blogs.jsx`);
		assert.deepEqual([preview.title, preview.link, preview.date], [blog.title, blog.link, blog.date]);
	}
});

test('every project has a unique title and an existing thumbnail', () => {
	assert.deepEqual(duplicates(projects.map(project => project.title)), []);
	for (const project of [...projects, ...featuredProjects]) {
		assert.ok(fs.existsSync(publicFile(project.thumbnail)), `${project.title}: ${project.thumbnail} does not exist`);
	}
});

test('every project language has an icon', () => {
	for (const project of projects.filter(p => p.language)) {
		const icon = `/assets/svg/skills/${project.language.toLowerCase()}.svg`;
		assert.ok(fs.existsSync(publicFile(icon)), `${project.title}: ${icon} does not exist`);
	}
});

test('featured projects are a subset of the projects', () => {
	for (const featured of featuredProjects) {
		const project = projects.find(p => p.title === featured.title);
		assert.ok(project, `featured project ${featured.title} is not in projects.jsx`);
		assert.deepEqual(featured, project, `featured project ${featured.title} differs from projects.jsx`);
	}
});
