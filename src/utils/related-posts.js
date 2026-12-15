// Picks the posts shown under "Related posts" at the end of a blog post. Pure, so
// tests/related-posts.test.mjs can run it in Node.
//
// A shared keyword counts double a shared tag: there are only a few broad tags
// (development, career, ...), while keywords are specific (mcp, arduino, ...).
// Posts that share nothing are left out; ties go to the newer post.
const KEYWORD_WEIGHT = 2;
const TAG_WEIGHT = 1;

function toSet(values) {
	return new Set((values || []).map(value => String(value).trim().toLowerCase()).filter(Boolean));
}

function shared(a, b) {
	return [...a].filter(value => b.has(value)).length;
}

export function relatedPosts(current, blogs, limit = 3) {
	const tags = toSet(current.tags);
	const keywords = toSet(current.keywords);

	return blogs
		.filter(blog => blog.link !== current.link)
		.map(blog => ({
			blog,
			score: KEYWORD_WEIGHT * shared(keywords, toSet(blog.keywords)) + TAG_WEIGHT * shared(tags, toSet(blog.tags)),
		}))
		.filter(({ score }) => score > 0)
		.sort((a, b) => b.score - a.score || b.blog.date.localeCompare(a.blog.date))
		.slice(0, limit)
		.map(({ blog }) => blog);
}
