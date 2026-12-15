// Client-side search for /blogs, with Fuse.js for fuzzy matching so typos ("kuberntes",
// "agnetic") still find the post. Pure functions, so tests/blog-search.test.mjs can run them in Node.
// The basic build: no extended search or logical queries, which this search does not use
import Fuse from 'fuse.js/basic';

const FUSE_OPTIONS = {
	// A hit in the title counts most, then the keywords, then the description
	keys: [
		{ name: 'title', weight: 3 },
		{ name: 'keywords', weight: 2 },
		{ name: 'description', weight: 1 },
	],
	threshold: 0.3,
	// Descriptions are long: a match near the end counts as much as one at the start
	ignoreLocation: true,
	ignoreDiacritics: true,
	minMatchCharLength: 2,
	useExtendedSearch: false,
};

// One index per list of posts, built on the first search instead of on every keystroke
const indexes = new WeakMap();

function indexFor(blogs) {
	if (!indexes.has(blogs)) {
		indexes.set(blogs, new Fuse(blogs, FUSE_OPTIONS));
	}
	return indexes.get(blogs);
}

// With a query the posts come in order of relevance, without one in their own order (newest
// first). The selected tag (if any) filters either list. An empty query and no tag return every post.
export function filterBlogs(blogs, { query = '', tag = null } = {}) {
	const search = query.trim();
	const matches = search ? indexFor(blogs).search(search).map(result => result.item) : blogs;

	return tag ? matches.filter(blog => blog.tags.includes(tag)) : matches;
}

// The tags that at least one post uses, alphabetically
export function usedTags(blogs) {
	return [...new Set(blogs.flatMap(blog => blog.tags))].sort((a, b) => a.localeCompare(b));
}
