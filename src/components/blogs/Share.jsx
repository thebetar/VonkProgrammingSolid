import { createSignal } from 'solid-js';

import Modal from '@/components/general/Modal';
import { secondaryButton } from '@/components/general/buttons';
import { CheckSvg, FacebookSvg, LinkedInSvg, LinkSvg } from '@/components/Icons';

const shareClass = `${secondaryButton} min-h-11 justify-start px-4`;
const pageUrl = () => encodeURIComponent(window.location.href);

export default function Share({ handleClose }) {
	const [copied, setCopied] = createSignal(false);

	function shareLinkedin() {
		window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl()}`, '_blank');
	}

	function shareFacebook() {
		window.open(`https://www.facebook.com/sharer/sharer.php?u=${pageUrl()}`, '_blank');
	}

	async function shareUrl() {
		try {
			await navigator.clipboard.writeText(window.location.href);
			setCopied(true);
		} catch {
			// No clipboard access (an insecure context or a denied permission): the label stays "Copy link"
		}
	}

	return (
		<Modal id="share-component" label="Share this post" handleClose={handleClose}>
			<h2 class="font-bold tracking-tight text-heading text-2xl pr-8">Share with your friends!</h2>
			<p class="mt-2 text-muted">
				Did you enjoy reading this blog? Share it with your friends, family, colleagues, your dog 🐶 or anyone else who
				would be interested!
			</p>

			<div class="mt-6 grid gap-2">
				<button id="share-linkedin-button" class={shareClass} onClick={shareLinkedin} aria-label="Share on LinkedIn">
					<LinkedInSvg width={18} height={18} />
					LinkedIn
				</button>
				<button id="share-facebook-button" class={shareClass} onClick={shareFacebook} aria-label="Share on Facebook">
					<FacebookSvg width={18} height={18} />
					Facebook
				</button>
				<button
					id="share-url-button"
					class={shareClass}
					onClick={shareUrl}
					aria-label={copied() ? 'Link copied' : 'Copy link'}
				>
					{copied() ? <CheckSvg width={18} height={18} /> : <LinkSvg width={18} height={18} />}
					<span role="status">{copied() ? 'Link copied' : 'Copy link'}</span>
				</button>
			</div>
		</Modal>
	);
}
