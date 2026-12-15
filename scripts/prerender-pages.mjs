// Pre-renders the site for crawlers and link preview bots that do not run JavaScript.
//
// For every blog post and every indexable page (/blogs, /projects, /skills, ...) it writes
// a copy of the built dist/index.html with
//   - the page's own <title>, description, canonical URL, Open Graph and Twitter tags
//     (blog posts use their image's .jpg copy as og:image, the others the social card), and
//   - the page's real content (titles, descriptions, links) as plain HTML inside #app,
//     instead of the homepage text that index.html carries.
//
// .htaccess serves dist/blog-pages/<slug>.html for /blogs/<slug> and
// dist/route-pages/<page>.html for /<page>. The homepage is dist/index.html itself; its
// content comes from scripts/generate-static-content.mjs.
//
// The app does not hydrate this HTML: src/index.jsx empties #app (`root.innerHTML = ''`)
// and renders the page as usual, and SEO.jsx removes the head tags marked data-default
// and sets its own. So the pre-rendered markup can never break the app, it only has to
// match what the app shows. Page titles and descriptions are read from each page's
// <SEO ... /> props and the content from the same data files the app uses.
//
// Usage: node scripts/prerender-pages.mjs [distDir]   (runs after `vite build`)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

import { ROOT, SRC, PUBLIC, importSrc } from './lib/load-src.mjs';
import { BASE_URL, SITE_NAME, escapeHtml, truncate } from './lib/text.mjs';
import {
	blogList,
	blogPostContent,
	contactContent,
	nowContent,
	pageContent,
	projectList,
	skillGroups,
	timeline,
} from './lib/page-content.mjs';

const DIST_PATH = path.resolve(process.argv[2] || path.join(ROOT, 'dist'));
const BLOG_OUT_DIR = path.join(DIST_PATH, 'blog-pages');
const ROUTE_OUT_DIR = path.join(DIST_PATH, 'route-pages');

const { blogs } = await importSrc('data/blogs.jsx');
const { projects } = await importSrc('data/projects.jsx');
const { skills, SkillType } = await importSrc('data/skills.jsx');
const { experience } = await importSrc('data/experience.jsx');
const { education } = await importSrc('data/education.jsx');
const { now } = await importSrc('data/now.jsx');
const { formatDate } = await importSrc('utils/format-date.js');
const { DEFAULT_SHARE_IMAGE_ALT, shareImage } = await importSrc('utils/share-image.js');

// info.jsx contains JSX, so only its social profile URLs are read from the source
function socialProfiles() {
	const source = fs.readFileSync(path.join(SRC, 'data/info.jsx'), 'utf8');
	const url = key => source.match(new RegExp(`\\b${key}:\\s*'(https://[^']+)'`))?.[1];
	return { github: url('github'), linkedin: url('linkedin'), stackoverflow: url('stackoverflow') };
}

// Pages with a fixed URL that should be indexed, and the HTML of their content
const ROUTE_PAGES = [
	{ file: 'BlogsPage.jsx', body: () => blogList(blogs, formatDate) },
	{ file: 'ProjectsPage.jsx', body: () => projectList(projects) },
	{ file: 'SkillsPage.jsx', body: () => skillGroups(skills, SkillType) },
	{ file: 'ExperiencesPage.jsx', body: () => timeline(experience) },
	{ file: 'EducationPage.jsx', body: () => timeline(education) },
	{ file: 'ContactPage.jsx', body: () => contactContent(socialProfiles()) },
	{
		file: 'ResumePage.jsx',
		body: () => `<h2>Experience</h2>\n${timeline(experience, 'h3')}\n<h2>Education</h2>\n${timeline(education, 'h3')}`,
	},
	{ file: 'NowPage.jsx', body: () => nowContent(now, formatDate) },
];

function checkBlogs() {
	blogs.forEach(blog => {
		if (!blog.title || !/^\/blogs\/[a-z0-9-]+$/.test(blog.link)) {
			throw new Error(`Invalid blog entry: ${JSON.stringify({ id: blog.id, title: blog.title, link: blog.link })}`);
		}
		if (blog.image && !fs.existsSync(path.join(PUBLIC, shareImage(blog.image)))) {
			throw new Error(`Missing share image ${shareImage(blog.image)} for ${blog.link}: add a .jpg copy of ${blog.image}`);
		}
	});
}

function replaceOnce(html, regex, replacement, label) {
	const matches = html.match(new RegExp(regex.source, 'g')) || [];
	if (matches.length !== 1) {
		throw new Error(`Expected exactly one ${label} in index.html, found ${matches.length}`);
	}
	return html.replace(regex, replacement);
}

function metaContent(html, key, value) {
	const regex = new RegExp(`(<meta\\s+data-default\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`);
	return replaceOnce(html, regex, (_, open, close) => `${open}${escapeHtml(value)}${close}`, `${key} tag`);
}

// Reads the title, description and path from a page's <SEO ... /> props, so the
// pre-rendered head can never drift from what the app sets at runtime.
function extractRoute(file) {
	const source = fs.readFileSync(path.join(SRC, 'pages', file), 'utf8');
	const seo = source.match(/<SEO\b([\s\S]*?)\/>/);
	if (!seo) throw new Error(`No <SEO /> in ${file}`);

	const attr = name => seo[1].match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
	const pathValue = attr('path') || source.match(/const path = '([^']+)'/)?.[1];
	const route = { title: attr('title'), description: attr('description'), link: pathValue };

	if (!route.title || !route.description || !/^\/[a-z-]+$/.test(route.link || '')) {
		throw new Error(`Could not read the SEO props of ${file}: ${JSON.stringify(route)}`);
	}
	return route;
}

// page: { title, description, link, image? }; content: the HTML that goes inside #app's <article>
function buildPage(template, page, content, type = 'article') {
	const title = `${SITE_NAME} - ${page.title}`;
	const description = truncate(page.description);
	const url = BASE_URL + page.link;
	const image = BASE_URL + shareImage(page.image);
	const imageAlt = page.image ? page.title : DEFAULT_SHARE_IMAGE_ALT;

	let html = template;
	html = replaceOnce(html, /<title data-default>[^<]*<\/title>/, () => `<title data-default>${escapeHtml(title)}</title>`, 'title tag');
	html = replaceOnce(html, /(<link\s+data-default\s+rel="canonical"\s+href=")[^"]*(")/, (_, open, close) => `${open}${url}${close}`, 'canonical tag');
	html = metaContent(html, 'description', description);
	html = metaContent(html, 'og:type', type);
	html = metaContent(html, 'og:url', url);
	html = metaContent(html, 'og:title', title);
	html = metaContent(html, 'og:description', description);
	html = metaContent(html, 'og:image', image);
	html = metaContent(html, 'og:image:alt', imageAlt);
	html = metaContent(html, 'twitter:url', url);
	html = metaContent(html, 'twitter:title', title);
	html = metaContent(html, 'twitter:description', description);
	html = metaContent(html, 'twitter:image', image);
	html = metaContent(html, 'twitter:image:alt', imageAlt);
	html = replaceOnce(
		html,
		/(<article class="no-javascript-app[^"]*">)[\s\S]*?(<\/article>)/,
		(_, open, close) => `${open}\n${content}\n${close}`,
		'no-javascript-app article',
	);
	return html;
}

function writeCompressed(filePath, html) {
	const buffer = Buffer.from(html);
	fs.writeFileSync(filePath, buffer);
	fs.writeFileSync(`${filePath}.gz`, zlib.gzipSync(buffer, { level: 9 }));
	fs.writeFileSync(
		`${filePath}.br`,
		zlib.brotliCompressSync(buffer, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }),
	);
}

function resetDir(dir) {
	fs.rmSync(dir, { recursive: true, force: true });
	fs.mkdirSync(dir, { recursive: true });
}

const template = fs.readFileSync(path.join(DIST_PATH, 'index.html'), 'utf8');
const relative = dir => path.relative(process.cwd(), dir) || dir;

checkBlogs();
resetDir(BLOG_OUT_DIR);
blogs.forEach(blog => {
	const slug = blog.link.replace('/blogs/', '');
	writeCompressed(path.join(BLOG_OUT_DIR, `${slug}.html`), buildPage(template, blog, blogPostContent(blog, formatDate)));
});
console.log(`Pre-rendered ${blogs.length} blog posts in ${relative(BLOG_OUT_DIR)}`);

resetDir(ROUTE_OUT_DIR);
ROUTE_PAGES.forEach(({ file, body }) => {
	const route = extractRoute(file);
	const html = buildPage(template, route, pageContent(route, body()), 'website');
	writeCompressed(path.join(ROUTE_OUT_DIR, `${route.link.slice(1)}.html`), html);
});
console.log(`Pre-rendered ${ROUTE_PAGES.length} pages in ${relative(ROUTE_OUT_DIR)}`);

// .htaccess rewrites /<page> to route-pages/<page>.html without checking that the file exists
// (the host's DOCUMENT_ROOT is unreliable), so every page it lists must have been written above
function checkHtaccessPages() {
	const htaccess = fs.readFileSync(path.join(DIST_PATH, '.htaccess'), 'utf8');
	const rule = htaccess.match(/RewriteRule \^\(([a-z|-]+)\)\/\?\$ \/route-pages\/\$1\.html/);
	if (!rule) throw new Error('No route-pages rule found in .htaccess');

	const missing = rule[1].split('|').filter(page => !fs.existsSync(path.join(ROUTE_OUT_DIR, `${page}.html`)));
	if (missing.length > 0) {
		throw new Error(`.htaccess rewrites to route-pages that were not generated: ${missing.join(', ')}`);
	}
}

checkHtaccessPages();
