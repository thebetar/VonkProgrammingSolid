import { formatDate } from '@/utils/format-date';
import { ShareSvg } from '@/components/Icons';

const buttonClass = 'inline-flex items-center gap-1.5 hover:text-ink transition-colors cursor-pointer';
const Divider = () => <span aria-hidden="true">|</span>;
const Emoji = ({ children }) => <span aria-hidden="true">{children}</span>;

function scrollToComments() {
	// The CSS reduced-motion rule does not cover scrolling started from JavaScript
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	document.querySelector('div#comments').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

export default function BlogPostMeta({ date, viewCount, commentCount, handleShare }) {
	const commentLabel = () => `${commentCount()} ${commentCount() === 1 ? 'comment' : 'comments'}`;

	return (
		<div class="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted tabular-nums">
			<span>
				<Emoji>📅</Emoji> <time datetime={date}>{formatDate(date)}</time>
			</span>
			<Divider />
			<span>
				<Emoji>👁️</Emoji> {viewCount()} {viewCount() === 1 ? 'view' : 'views'}
			</span>
			<Divider />
			<button class={buttonClass} onClick={scrollToComments} aria-label={`${commentLabel()}, go to the comments`}>
				<Emoji>🗨️</Emoji> {commentLabel()}
			</button>
			<span aria-hidden="true" class="hidden sm:inline">
				|
			</span>
			<button id="share-icon" class={buttonClass} onClick={handleShare} aria-label="Share this blog">
				<ShareSvg width={14} height={14} />
				Share
			</button>
		</div>
	);
}
