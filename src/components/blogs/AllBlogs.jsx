import { createSignal, For, onMount } from 'solid-js';

import { blogs } from '@/data/blog-previews';
import PageHeader from '@/components/skills/PageHeader';
import BlogCard from '@/components/blogs/BlogCard';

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
		<section class="flex items-center justify-start flex-col dark:text-white">
			<PageHeader>Blog</PageHeader>

			<div class="flex justify-center md:mb-8 mb-2">
				<div>
					<a href="/" class="underline" aria-label="Go to homepage">
						Go to homepage
					</a>{' '}
					🏚️
				</div>
			</div>

			<div class="xl:w-[960px] md:w-[720px] w-full">
				<For each={blogs}>{blog => <BlogCard blog={blog} views={() => viewCounts()[blog.id]} />}</For>
			</div>
		</section>
	);
}
