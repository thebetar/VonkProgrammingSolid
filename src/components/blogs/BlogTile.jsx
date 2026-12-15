import { Show } from 'solid-js';
import { Dynamic } from 'solid-js/web';

import { formatDate } from '@/utils/format-date';
import TagList from '@/components/blogs/TagList';
import { EyeSvg } from '@/components/Icons';

const formatViews = count => `${count.toLocaleString('en-US')} ${count === 1 ? 'view' : 'views'}`;

// The whole tile is the link (the title's ::after covers it); its focus ring is drawn on the tile
const tileClass = [
	'group relative flex flex-col p-5 md:p-6 rounded-2xl border border-line bg-paper transition-colors',
	'hover:border-accent/60 hover:bg-surface',
	'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-accent has-[a:focus-visible]:outline-offset-2',
].join(' ');

// A post as a card, for the /blogs grid and the related posts under a post
export default function BlogTile({ blog, views = () => undefined, headingLevel = 'h3' }) {
	return (
		<article class={tileClass}>
			<div class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted tabular-nums">
				<time datetime={blog.date}>{formatDate(blog.date)}</time>
				<Show when={views() !== undefined}>
					<span class="inline-flex items-center gap-1.5" aria-label={formatViews(views())}>
						<EyeSvg width={14} height={14} />
						{formatViews(views())}
					</span>
				</Show>
			</div>
			<Dynamic component={headingLevel} class="mt-3 font-bold tracking-tight text-xl leading-snug text-pretty text-ink">
				<a
					href={blog.link}
					aria-label={blog.title}
					class="group-hover:text-accent-text transition-colors focus-visible:outline-none after:absolute after:inset-0 after:rounded-2xl"
				>
					{blog.title}
				</a>
			</Dynamic>
			<p class="mt-2 text-[0.9375rem] text-muted leading-relaxed line-clamp-3">{blog.description}</p>
			<div class="mt-auto pt-5">
				<TagList tags={blog.tags} />
			</div>
		</article>
	);
}
