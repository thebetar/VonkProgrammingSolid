import { createMemo, createSignal, For, onMount, Show } from 'solid-js';

import { blogs } from '@/data/blog-previews';
import { filterBlogs, usedTags } from '@/utils/blog-search';
import PageHeader from '@/components/general/PageHeader';
import BlogTile from '@/components/blogs/BlogTile';
import BlogSearch from '@/components/blogs/BlogSearch';
import TagFilter from '@/components/blogs/TagFilter';
import BlogResultCount from '@/components/blogs/BlogResultCount';
import NoBlogsFound from '@/components/blogs/NoBlogsFound';

const tags = usedTags(blogs);

export default function AllBlogs() {
	const [viewCounts, setViewCounts] = createSignal({});
	const [query, setQuery] = createSignal('');
	const [tag, setTag] = createSignal(null);

	const results = createMemo(() => filterBlogs(blogs, { query: query(), tag: tag() }));

	function clearFilters() {
		setQuery('');
		setTag(null);
	}

	// Without an id, blog.php lists every blog with its views and does not count a view
	async function fetchViewCounts() {
		try {
			const response = await fetch('/scripts/blog.php');
			const data = await response.json();

			if (!Array.isArray(data)) {
				return;
			}

			setViewCounts(Object.fromEntries(data.map(blog => [blog.id, Number(blog.views)])));
		} catch {
			// View counts are optional, the list still renders without them
		}
	}

	onMount(fetchViewCounts);

	return (
		<section>
			<PageHeader
				title="Blog"
				intro="Tutorials and deep-dives on full-stack development, AI, networking, IoT, code quality and the craft of building software."
			/>

			<div role="search" class="mb-8 p-4 md:p-6 flex flex-col gap-5 rounded-2xl border border-line bg-surface">
				<BlogSearch query={query} handleInput={setQuery} />
				<TagFilter tags={tags} selected={tag} handleSelect={setTag} />
			</div>

			<BlogResultCount count={() => results().length} total={blogs.length} />
			<Show when={results().length > 0} fallback={<NoBlogsFound handleClear={clearFilters} />}>
				<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
					<For each={results()}>
						{blog => <BlogTile blog={blog} views={() => viewCounts()[blog.id]} headingLevel="h2" />}
					</For>
				</div>
			</Show>
		</section>
	);
}
