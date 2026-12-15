import { createSignal } from 'solid-js';

import Modal from '@/components/general/Modal';
import { secondaryButton } from '@/components/general/buttons';
import { FacebookSvg, LinkedInSvg, LinkSvg } from '@/components/Icons';

export default function Share({ handleClose }) {
	const [copyLabel, setCopyLabel] = createSignal('Copy URL');

	function shareLinkedin() {
		const url = `https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`;
		window.open(url, '_blank');
	}

	function shareFacebook() {
		const url = `https://www.facebook.com/sharer/sharer.php?u=${window.location.href}&amp;src=sdkpreparse`;
		window.open(url, '_blank');
	}

	function shareUrl() {
		navigator.clipboard.writeText(window.location.href);
		setCopyLabel('URL copied');
	}

	return (
		<Modal id="share-component" label="Share this blog" handleClose={handleClose}>
			<h2 class="font-bold tracking-tight text-heading text-2xl pr-8">Share with your friends!</h2>
			<p class="mt-2 text-muted">
				Did you enjoy reading this blog? Share it with your friends, family, colleagues, your dog 🐶 or anyone else who
				would be interested!
			</p>

			<div class="mt-6 grid gap-2">
				<button id="share-linkedin-button" class={secondaryButton} onClick={shareLinkedin} aria-label="Share on LinkedIn">
					<LinkedInSvg width={16} height={16} />
					LinkedIn
				</button>
				<button id="share-facebook-button" class={secondaryButton} onClick={shareFacebook} aria-label="Share on Facebook">
					<FacebookSvg width={16} height={16} />
					Facebook
				</button>
				<button id="share-url-button" class={secondaryButton} onClick={shareUrl} aria-label={copyLabel()}>
					<LinkSvg width={16} height={16} />
					{copyLabel()}
				</button>
			</div>
		</Modal>
	);
}
