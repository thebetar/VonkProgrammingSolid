import { For, Show } from 'solid-js';

import { blogs } from '@/data/blogs';
import { relatedPosts } from '@/utils/related-posts';
import BlogTile from '@/components/blogs/BlogTile';

export default function RelatedPosts({ current }) {
	const related = relatedPosts(current, blogs);

	return (
		<Show when={related.length > 0}>
			<section aria-labelledby="related-posts" class="mt-20 pt-12 border-t border-line xl:col-span-2">
				<h2 id="related-posts" class="font-bold tracking-tight text-heading text-2xl md:text-3xl">
					Related posts
				</h2>
				<div class="mt-8 grid gap-4 lg:grid-cols-3">
					<For each={related}>{blog => <BlogTile blog={blog} />}</For>
				</div>
			</section>
		</Show>
	);
}
