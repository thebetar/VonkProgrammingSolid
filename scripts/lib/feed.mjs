// Builds the RSS 2.0 feed of the blog (served as /feed.xml) from src/data/blogs.jsx.
import fs from 'node:fs';
import path from 'node:path';

import { BASE_URL, SITE_NAME, cleanText, escapeXml, newestFirst } from './text.mjs';

export const FEED_PATH = '/feed.xml';

// Dates in blogs.jsx have no time; publish them at noon UTC so no time zone moves them to another day
function rfc822(isoDate) {
	const date = new Date(`${isoDate}T12:00:00Z`);
	if (Number.isNaN(date.getTime())) {
		throw new Error(`Invalid blog date: ${isoDate}`);
	}
	return date.toUTCString();
}

function enclosure(image, publicDir) {
	if (!image) return '';
	const file = path.join(publicDir, image);
	if (!fs.existsSync(file)) {
		throw new Error(`Blog image ${image} does not exist in public/`);
	}
	return `\n      <enclosure url="${escapeXml(BASE_URL + image)}" length="${fs.statSync(file).size}" type="image/jpeg" />`;
}

function buildItem(blog, { publicDir, shareImage }) {
	const url = BASE_URL + blog.link;
	const categories = blog.tags.map(tag => `\n      <category>${escapeXml(tag)}</category>`).join('');

	return `    <item>
      <title>${escapeXml(cleanText(blog.title))}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${rfc822(blog.date)}</pubDate>
      <description>${escapeXml(cleanText(blog.description))}</description>${categories}${enclosure(blog.image && shareImage(blog.image), publicDir)}
    </item>`;
}

// blogs: the array from src/data/blogs.jsx; shareImage: from src/utils/share-image.js (the .jpg copy)
export function buildFeed(blogs, { publicDir, shareImage }) {
	const sorted = [...blogs].sort(newestFirst);
	// The newest post date, not the build time, so the file only changes when the content does
	const lastBuildDate = rfc822(sorted[0].date);

	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME} blog</title>
    <link>${BASE_URL}/blogs</link>
    <atom:link href="${BASE_URL}${FEED_PATH}" rel="self" type="application/rss+xml" />
    <description>Tutorials and deep-dives on full-stack development, AI, networking, IoT, code quality and the craft of building software.</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <image>
      <url>${BASE_URL}/assets/images/social-card.jpg</url>
      <title>${SITE_NAME} blog</title>
      <link>${BASE_URL}/blogs</link>
    </image>
${sorted.map(blog => buildItem(blog, { publicDir, shareImage })).join('\n')}
  </channel>
</rss>
`;
}
