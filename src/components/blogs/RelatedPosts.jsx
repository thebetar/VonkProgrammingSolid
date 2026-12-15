import { For, Show } from 'solid-js';

import { blogs } from '@/data/blogs';
import { relatedPosts } from '@/utils/related-posts';
import BlogCard from '@/components/blogs/BlogCard';

export default function RelatedPosts({ current }) {
	const related = relatedPosts(current, blogs);

	return (
		<Show when={related.length > 0}>
			<section aria-labelledby="related-posts" class="max-w-[44rem] mx-auto mt-16 pt-8 border-t border-line">
				<h2 id="related-posts" class="font-bold tracking-tight text-heading text-2xl mb-6">
					Related posts
				</h2>
				<For each={related}>{blog => <BlogCard blog={blog} />}</For>
			</section>
		</Show>
	);
}
