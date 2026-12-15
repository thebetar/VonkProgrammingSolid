// Writes the homepage's content (blogs, featured projects, experience, skills, education)
// as plain HTML between the STATIC_CONTENT markers in index.html, below the hand-written
// hero. It is what crawlers without JavaScript see on https://vonkprogramming.nl/; the
// app empties #app and renders the real page. The other pages get the same treatment
// from scripts/prerender-pages.mjs. CI runs this before the build; commit the result.
//
// Usage: node scripts/generate-static-content.mjs
import fs from 'node:fs';
import path from 'node:path';

import { ROOT, importSrc } from './lib/load-src.mjs';
import { escapeHtml } from './lib/text.mjs';
import { blogList, projectList, siteNav, timeline } from './lib/page-content.mjs';

const INDEX_HTML_PATH = path.join(ROOT, 'index.html');
const START_MARKER = '<!-- STATIC_CONTENT_START -->';
const END_MARKER = '<!-- STATIC_CONTENT_END -->';

const { blogs } = await importSrc('data/blogs.jsx');
const { projects } = await importSrc('data/featured-projects.jsx');
const { experience } = await importSrc('data/experience.jsx');
const { skills } = await importSrc('data/skills.jsx');
const { education } = await importSrc('data/featured-education.jsx');
const { formatDate } = await importSrc('utils/format-date.js');

const skillList = `<ul>\n${skills.map(skill => `\t<li>${escapeHtml(skill.title)}</li>`).join('\n')}\n</ul>`;

const html = [
	START_MARKER,
	'<div>',
	siteNav(),
	'<h2>Blog</h2>',
	blogList(blogs, formatDate, 'h3'),
	'<h2>Projects</h2>',
	projectList(projects, 'h3'),
	'<h2>Experience</h2>',
	timeline(experience, 'h3'),
	'<h2>Skills</h2>',
	skillList,
	'<h2>Education</h2>',
	timeline(education, 'h3'),
	'</div>',
	END_MARKER,
].join('\n');

const indexHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
const block = new RegExp(`${START_MARKER}[\\s\\S]*?${END_MARKER}`);

if (!block.test(indexHtml)) {
	throw new Error(`index.html has no ${START_MARKER} ... ${END_MARKER} block`);
}

fs.writeFileSync(INDEX_HTML_PATH, indexHtml.replace(block, () => html), 'utf8');
