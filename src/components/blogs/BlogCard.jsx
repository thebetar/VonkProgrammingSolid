import { For, Show } from 'solid-js';

import { getTagColor } from '@/data/blog-tags';

export default function BlogCard({ blog, views }) {
	const readmoreLink = blog.link.split('/').pop().split('-').join(' ').toLowerCase();

	const formatViews = count => `${count.toLocaleString('en-US')} ${count === 1 ? 'view' : 'views'}`;

	return (
		<article class="md:my-16 my-8">
			<div class="flex justify-between md:flex-row flex-col md:items-center mb-2">
				<h3 class="text-xl font-semibold">{blog.title}</h3>
				<div class="flex items-center gap-x-2 text-sm dark:text-gray">
					<span>{blog.date}</span>
					<Show when={views() !== undefined}>
						<span aria-hidden="true">|</span>
						<span aria-label={formatViews(views())}>👁️ {formatViews(views())}</span>
					</Show>
				</div>
			</div>

			<div class="flex gap-x-2 mb-2">
				<For each={blog.tags.sort((a, b) => a.localeCompare(b))}>
					{tag => (
						<span
							class={[
								'text-xs',
								'text-white',
								'capitalize',
								'px-2',
								'py-1',
								'rounded-md',
								'font-semibold',
								`bg-${getTagColor(tag)}-700`,
							].join(' ')}
						>
							{tag}
						</span>
					)}
				</For>
			</div>

			<p class="text-base md:text-sm dark:text-gray mb-1">{blog.description}</p>
			<a
				aria-label={`Read more about ${readmoreLink}`}
				href={blog.link}
				class="text-sm dark:text-gray underline hover:opacity-70 transition-opacity"
			>
				Read more about {readmoreLink}
			</a>
		</article>
	);
}
