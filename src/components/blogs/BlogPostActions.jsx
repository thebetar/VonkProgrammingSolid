import { outlineButton, primaryButton } from '@/components/general/buttons';
import { CommentSvg, MailSvg, RssSvg, ShareSvg } from '@/components/Icons';

// min-h-11 keeps every action at least 44px tall for thumbs
const subscribeClass = `${primaryButton} col-span-3 min-h-11 sm:px-5`;
// Narrower padding on phones, where three actions share a row; icons never shrink away
const actionClass = `${outlineButton} min-h-11 px-2 sm:px-4 [&>svg]:shrink-0`;

function openSubscribe() {
	// Layout listens for this event and opens the subscribe popup
	document.querySelector('body').dispatchEvent(new Event('open-subscribe'));
}

// The card at the end of a post: subscribe, share, comment or follow the RSS feed
export default function BlogPostActions({ handleShare, handleComment }) {
	return (
		<section
			aria-labelledby="post-end-title"
			class="max-w-[44rem] mx-auto mt-16 p-6 md:p-8 rounded-2xl border border-line bg-surface xl:col-start-1 xl:w-full"
		>
			<h2 id="post-end-title" class="font-bold tracking-tight text-heading text-2xl">
				Enjoyed this post?
			</h2>
			<p class="mt-2 text-muted leading-relaxed">
				Subscribe to get an email when the next post is out, share it with someone who would like it, or let me know
				what you think in the comments.
			</p>

			<div class="mt-6 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
				<button id="subscribe-popup-button" class={subscribeClass} onClick={openSubscribe} aria-label="Subscribe">
					<MailSvg width={17} height={17} />
					Subscribe
				</button>
				<button id="share-button" class={actionClass} onClick={handleShare} aria-label="Share this post">
					<ShareSvg width={16} height={16} />
					Share
				</button>
				<button class={actionClass} onClick={handleComment} aria-label="Write a comment">
					<CommentSvg width={16} height={16} />
					Comment
				</button>
				{/* rel="external" stops the router from handling /feed.xml as an app route */}
				<a href="/feed.xml" rel="external" class={actionClass} aria-label="RSS feed of the blog">
					<RssSvg width={16} height={16} />
					RSS
				</a>
			</div>
		</section>
	);
}
