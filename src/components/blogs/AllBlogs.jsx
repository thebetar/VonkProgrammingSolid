import { createSignal, For, onMount } from 'solid-js';

import { blogs } from '@/data/blog-previews';
import PageHeader from '@/components/general/PageHeader';
import BlogCard from '@/components/blogs/BlogCard';
import FeedLink from '@/components/blogs/FeedLink';

export default function AllBlogs() {
	const [viewCounts, setViewCounts] = createSignal({});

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

			<div class="max-w-[52rem] mb-8 flex justify-end">
				<FeedLink />
			</div>

			<div class="max-w-[52rem]">
				<For each={blogs}>{blog => <BlogCard blog={blog} views={() => viewCounts()[blog.id]} headingLevel="h2" />}</For>
			</div>
		</section>
	);
}
