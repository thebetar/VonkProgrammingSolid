// Plain, semantic HTML of each page's content for the pre-rendered pages (and the
// homepage fallback in index.html). Crawlers and link preview bots that do not run
// JavaScript read this; the app throws it away (`root.innerHTML = ''` in src/index.jsx)
// and renders the real page, so it only has to be correct, not pretty.
import { importSrc } from './load-src.mjs';
import { cleanText, escapeHtml } from './text.mjs';

const { formatDateRange } = await importSrc('utils/date-range.js');

const NAV = [
	['/', 'Home'],
	['/blogs', 'Blog'],
	['/projects', 'Projects'],
	['/experience', 'Experience'],
	['/skills', 'Skills'],
	['/education', 'Education'],
	['/now', 'Now'],
	['/contact', 'Contact'],
];

const e = text => escapeHtml(cleanText(text));
const list = (items, render) => `<ul>\n${items.map(item => `\t<li>${render(item)}</li>`).join('\n')}\n</ul>`;
const link = (href, text) => `<a href="${escapeHtml(href)}">${e(text)}</a>`;
const hostname = url => new URL(url).hostname.replace(/^www\./, '');

export function siteNav() {
	return `<nav aria-label="Main">\n${list(NAV, ([href, label]) => link(href, label))}\n</nav>`;
}

// formatDate: src/utils/format-date.js, so the dates read like the app's.
// h: the heading level of each entry (h2 on its own page, h3 under a homepage section)
export function blogList(blogs, formatDate, h = 'h2') {
	return list(
		blogs,
		blog =>
			`<${h}>${link(blog.link, blog.title)}</${h}><p><time datetime="${blog.date}">${formatDate(blog.date)}</time></p><p>${e(blog.description)}</p>`,
	);
}

export function projectList(projects, h = 'h2') {
	const links = project =>
		[project.githubUrl && link(project.githubUrl, 'Source code'), project.liveUrl && link(project.liveUrl, 'Live version')]
			.filter(Boolean)
			.join(' | ');

	return list(projects, project => `<${h}>${e(project.title)}</${h}><p>${e(project.description)}</p><p>${links(project)}</p>`);
}

// Experience and education entries share one shape (name, title?, dates, location, description[], link?)
export function timeline(items, h = 'h2') {
	return list(items, item => {
		const meta = [item.title, formatDateRange(item), item.location].filter(Boolean).map(e).join(' | ');
		const description = item.description.map(line => `<p>${e(line)}</p>`).join('');
		const website = item.link ? `<p>${link(item.link, hostname(item.link))}</p>` : '';
		return `<${h}>${e(item.name)}</${h}><p>${meta}</p>${description}${website}`;
	});
}

export function skillGroups(skills, SkillType) {
	return Object.values(SkillType)
		.map(type => [type, skills.filter(skill => skill.type === type)])
		.filter(([, group]) => group.length > 0)
		.map(([type, group]) => `<h2>${e(type)}</h2>\n${list(group, skill => e(skill.title))}`)
		.join('\n');
}

// page: { title, description } from the page's <SEO /> props; body: the page's own HTML
export function pageContent(page, body) {
	return `${siteNav()}\n<h1>${e(page.title)}</h1>\n<p>${e(page.description)}</p>\n${body}`;
}

export function blogPostContent(blog, formatDate) {
	const tags = blog.tags.length ? `<p>Tags: ${blog.tags.map(e).join(', ')}</p>` : '';
	return [
		siteNav(),
		`<h1>${e(blog.title)}</h1>`,
		`<p><time datetime="${blog.date}">${formatDate(blog.date)}</time></p>`,
		`<p>${e(blog.description)}</p>`,
		tags,
		`<p>${link('/blogs', 'See all blogs')}</p>`,
	]
		.filter(Boolean)
		.join('\n');
}

export function nowContent(now, formatDate) {
	const items = list(
		now.items,
		item => `<h2>${e(item.title)}</h2><p>${e(item.description)}</p><p>${link(item.link, item.linkLabel)}</p>`,
	);
	return `<p>Last updated <time datetime="${now.updated}">${formatDate(now.updated)}</time></p>\n${items}`;
}

// socials: { github, linkedin, stackoverflow } URLs
export function contactContent(socials) {
	const profiles = [
		[socials.github, 'GitHub'],
		[socials.linkedin, 'LinkedIn'],
		[socials.stackoverflow, 'Stack Overflow'],
	].filter(([href]) => href);

	return `<p>The contact form on this page needs JavaScript. You can also find me here:</p>\n${list(profiles, ([href, label]) => link(href, label))}`;
}
