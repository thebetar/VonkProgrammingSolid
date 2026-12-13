import { secondaryButton } from '@/components/general/buttons';

function openSubscribe() {
	// Layout listens for this event and opens the subscribe popup
	document.querySelector('body').dispatchEvent(new Event('open-subscribe'));
}

export default function BlogPostActions({ handleShare, handleComment }) {
	return (
		<div class="max-w-[44rem] mx-auto mt-14 pt-8 border-t border-line grid sm:grid-cols-3 gap-2">
			<button id="subscribe-popup-button" class={secondaryButton} onClick={openSubscribe} aria-label="Subscribe">
				<span aria-hidden="true">📚</span> Subscribe
			</button>
			<button id="share-button" class={secondaryButton} onClick={handleShare} aria-label="Share">
				<span aria-hidden="true">🧠</span> Share
			</button>
			<button class={secondaryButton} onClick={handleComment} aria-label="Comment">
				<span aria-hidden="true">🗨️</span> Comment
			</button>
		</div>
	);
}
