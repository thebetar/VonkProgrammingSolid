import { BASE_URL } from './text.mjs';

// lastmod must be the date the content really changed, otherwise Google ignores it.
// The homepage and /blogs change with every new post, so they get the newest post's
// date and /now gets its own "last updated" date; the other pages have no reliable date
// (CI uses a shallow clone, so git history is not available) and leave lastmod out,
// which the sitemap spec allows.
export const STATIC_ROUTES = [
	{ loc: '/', priority: '1.0', changefreq: 'weekly', followsBlogs: true },
	{ loc: '/blogs', priority: '0.9', changefreq: 'weekly', followsBlogs: true },
	{ loc: '/projects', priority: '0.7', changefreq: 'monthly' },
	{ loc: '/now', priority: '0.6', changefreq: 'monthly', followsNow: true },
	{ loc: '/skills', priority: '0.7', changefreq: 'yearly' },
	{ loc: '/experience', priority: '0.7', changefreq: 'yearly' },
	{ loc: '/resume', priority: '0.7', changefreq: 'yearly' },
	{ loc: '/education', priority: '0.5', changefreq: 'yearly' },
	{ loc: '/contact', priority: '0.6', changefreq: 'yearly' },
];

function buildUrl({ loc, lastmod, changefreq, priority }) {
	const lastmodTag = lastmod ? `\n        <lastmod>${lastmod}</lastmod>` : '';
	return `    <url>
        <loc>${BASE_URL}${loc}</loc>${lastmodTag}
        <changefreq>${changefreq}</changefreq>
        <priority>${priority}</priority>
    </url>`;
}

// blogs: the array from src/data/blogs.jsx; nowUpdated: `now.updated` from src/data/now.jsx
export function buildSitemap(blogs, { nowUpdated } = {}) {
	const modified = blog => blog.dateModified || blog.date;
	const newestPost = blogs.map(modified).sort().at(-1);

	const routes = STATIC_ROUTES.map(({ followsBlogs, followsNow, ...route }) => {
		const lastmod = followsBlogs ? newestPost : followsNow ? nowUpdated : undefined;
		return buildUrl({ ...route, lastmod });
	});

	const posts = blogs.map(blog =>
		buildUrl({ loc: blog.link, lastmod: modified(blog), changefreq: 'monthly', priority: '0.8' }),
	);

	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...routes, ...posts].join('\n')}
</urlset>
`;
}
