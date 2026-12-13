import { loadTracker } from '@/utils/tracker';
import { primaryButton, secondaryButton } from '@/components/general/buttons';

export default function Cookie({ handleClose }) {
	const declineCookie = () => {
		localStorage.setItem('cookie-accept', 'decline');
		handleClose();
	};

	const acceptCookie = () => {
		localStorage.setItem('cookie-accept', 'accept');
		loadTracker();
		handleClose();
	};

	return (
		<div
			id="cookie-component"
			role="dialog"
			aria-label="Cookie statement"
			class="fixed z-50 bottom-16 left-3 right-3 md:bottom-6 md:left-6 md:right-auto md:max-w-sm bg-surface text-ink border border-line rounded-2xl shadow-2xl p-5"
		>
			<p class="font-slab font-semibold text-heading text-xl">Cookie statement</p>
			<p class="mt-2 text-sm text-muted">
				Our website sprinkles <span class="text-spark-text font-semibold">digital cookies</span> to see what you love.
				Don't worry, these cookies play nice, no personal info nabbing. Your privacy is our priority like a squirrel
				guarding its acorns 🌰🐿️
			</p>
			<p class="mt-2 text-sm font-semibold">Do you want to accept our cookies?</p>

			<div class="mt-4 grid grid-cols-2 gap-2">
				<button id="cookie-decline" aria-label="Decline cookies" class={secondaryButton} onClick={declineCookie}>
					Decline
				</button>
				<button id="cookie-accept" aria-label="Accept cookies" class={primaryButton} onClick={acceptCookie}>
					Accept
				</button>
			</div>
		</div>
	);
}
