import { Show } from 'solid-js';

import { formatDate } from '@/utils/format-date';
import { CalendarSvg, ClockSvg, CommentSvg, EyeSvg, ShareSvg } from '@/components/Icons';

const itemClass = 'inline-flex items-center gap-1.5';
const buttonClass = `${itemClass} -my-1 py-1 hover:text-accent-text transition-colors cursor-pointer`;
const plural = (count, word) => `${count.toLocaleString('en-US')} ${word}${count === 1 ? '' : 's'}`;

export default function BlogPostMeta({ date, minutes, viewCount, commentCount, handleShare, handleComments }) {
	const commentLabel = () => plural(commentCount(), 'comment');

	return (
		<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted tabular-nums">
			<span class={itemClass}>
				<CalendarSvg width={15} height={15} />
				<time datetime={date}>{formatDate(date)}</time>
			</span>
			<Show when={minutes()}>
				<span class={itemClass}>
					<ClockSvg width={15} height={15} />
					{minutes()} min read
				</span>
			</Show>
			<span class={itemClass}>
				<EyeSvg width={15} height={15} />
				{plural(Number(viewCount()) || 0, 'view')}
			</span>
			<button class={buttonClass} onClick={handleComments} aria-label={`${commentLabel()}, go to the comments`}>
				<CommentSvg width={15} height={15} />
				{commentLabel()}
			</button>
			<button id="share-icon" class={buttonClass} onClick={handleShare} aria-label="Share this post">
				<ShareSvg width={15} height={15} />
				Share
			</button>
		</div>
	);
}
