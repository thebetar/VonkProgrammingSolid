// Reading time and table of contents, read from a post's rendered content so the content
// files need no extra data

const WORDS_PER_MINUTE = 225;

export function readingMinutes(element) {
	const words = element.textContent.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function slugify(text) {
	return text
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

// The h2s of the post, each with an id to link to. Headings without an id get one from their
// text; the "post-" prefix keeps those apart from the page's own ids (such as #post-comments)
export function collectHeadings(element) {
	const headings = [...element.querySelectorAll('h2')];
	const used = new Set();

	return headings.map((heading, index) => {
		if (!heading.id || used.has(heading.id)) {
			heading.id = `post-${slugify(heading.textContent) || index}`;
		}
		used.add(heading.id);
		return { id: heading.id, text: heading.textContent.trim() };
	});
}
