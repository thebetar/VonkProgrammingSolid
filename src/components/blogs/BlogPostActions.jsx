import { secondaryButton } from '@/components/general/buttons';
import { CommentSvg, MailSvg, ShareSvg } from '@/components/Icons';

function openSubscribe() {
	// Layout listens for this event and opens the subscribe popup
	document.querySelector('body').dispatchEvent(new Event('open-subscribe'));
}

export default function BlogPostActions({ handleShare, handleComment }) {
	return (
		<div class="max-w-[44rem] mx-auto mt-14 pt-8 border-t border-line">
			<p class="font-slab font-semibold text-heading text-2xl">Thanks for reading</p>
			<div class="mt-5 flex flex-wrap gap-3">
				<button
					id="subscribe-popup-button"
					class={secondaryButton}
					onClick={openSubscribe}
					aria-label="Subscribe to new posts"
				>
					<MailSvg width={16} height={16} />
					Subscribe to new posts
				</button>
				<button id="share-button" class={secondaryButton} onClick={handleShare} aria-label="Share">
					<ShareSvg width={16} height={16} />
					Share
				</button>
				<button class={secondaryButton} onClick={handleComment} aria-label="Leave a comment">
					<CommentSvg width={16} height={16} />
					Leave a comment
				</button>
			</div>
		</div>
	);
}
