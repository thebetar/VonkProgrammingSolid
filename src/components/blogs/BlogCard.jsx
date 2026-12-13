import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';

import { formatDate } from '@/utils/format-date';
import TagList from '@/components/blogs/TagList';
import { EyeSvg } from '@/components/Icons';

const formatViews = count => `${count.toLocaleString('en-US')} ${count === 1 ? 'view' : 'views'}`;

export default function BlogCard({ blog, views = () => undefined, headingLevel = 'h3' }) {
	return (
		<article class="relative py-7 first:pt-0 border-b border-line last:border-b-0">
			<div class="text-sm text-muted tabular-nums flex flex-wrap gap-x-5 gap-y-1">
				<time datetime={blog.date}>{formatDate(blog.date)}</time>
				<Show when={views() !== undefined}>
					<span class="inline-flex items-center gap-1.5" aria-label={formatViews(views())}>
						<EyeSvg width={14} height={14} />
						{formatViews(views())}
					</span>
				</Show>
			</div>

			<div class="mt-2">
				<Dynamic component={headingLevel} class="font-bold tracking-tight text-[1.5rem] leading-tight text-ink">
					<a
						href={blog.link}
						aria-label={blog.title}
						class="hover:text-accent-text transition-colors after:absolute after:inset-0"
					>
						{blog.title}
					</a>
				</Dynamic>
				<p class="mt-2 text-muted leading-relaxed line-clamp-3">{blog.description}</p>
				<div class="mt-3">
					<TagList tags={blog.tags} />
				</div>
			</div>
		</article>
	);
}
