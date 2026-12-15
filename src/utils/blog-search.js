// Client-side search for /blogs. Pure functions, so tests/blog-search.test.mjs can run them in Node.

// Lower case without accents, so "naive" also finds "naïve"
export function normalise(text) {
	return String(text || '')
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase();
}

function searchableText(blog) {
	return normalise([blog.title, blog.description, ...(blog.keywords || [])].join(' '));
}

// Every word of the query has to appear in the title, description or keywords, and the post
// must have the selected tag (if any). An empty query and no tag return every post.
export function filterBlogs(blogs, { query = '', tag = null } = {}) {
	const words = normalise(query).split(/\s+/).filter(Boolean);

	return blogs.filter(blog => {
		if (tag && !blog.tags.includes(tag)) return false;
		if (words.length === 0) return true;

		const text = searchableText(blog);
		return words.every(word => text.includes(word));
	});
}

// The tags that at least one post uses, alphabetically
export function usedTags(blogs) {
	return [...new Set(blogs.flatMap(blog => blog.tags))].sort((a, b) => a.localeCompare(b));
}
