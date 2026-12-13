import { formatDate } from '@/utils/format-date';
import { CalendarSvg, CommentSvg, EyeSvg, ShareSvg } from '@/components/Icons';

const itemClass = 'inline-flex items-center gap-1.5';
const buttonClass = `${itemClass} hover:text-ink transition-colors cursor-pointer`;

function scrollToComments() {
	document.querySelector('div#comments').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function BlogPostMeta({ date, viewCount, commentCount, handleShare }) {
	const commentLabel = () => `${commentCount()} ${commentCount() === 1 ? 'comment' : 'comments'}`;

	return (
		<div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted tabular-nums">
			<span class={itemClass}>
				<CalendarSvg width={15} height={15} />
				<time datetime={date}>{formatDate(date)}</time>
			</span>
			<span class={itemClass}>
				<EyeSvg width={15} height={15} />
				{viewCount()} {viewCount() === 1 ? 'view' : 'views'}
			</span>
			<button class={buttonClass} onClick={scrollToComments} aria-label={`${commentLabel()}, go to the comments`}>
				<CommentSvg width={15} height={15} />
				{commentLabel()}
			</button>
			<button id="share-icon" class={buttonClass} onClick={handleShare} aria-label="Share this blog">
				<ShareSvg width={15} height={15} />
				Share
			</button>
		</div>
	);
}
