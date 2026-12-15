import { onCleanup, onMount } from 'solid-js';

import { CloseSvg } from '@/components/Icons';

// Keyboard users land in the dialog when it opens, can close it with Escape and get their
// focus back where it was when it closes
export default function Modal({ id, label, handleClose, children }) {
	let panel;
	const previousFocus = document.activeElement;

	function closeOnEscape(event) {
		if (event.key === 'Escape') handleClose();
	}

	onMount(() => {
		panel.focus();
		document.addEventListener('keydown', closeOnEscape);
	});

	onCleanup(() => {
		document.removeEventListener('keydown', closeOnEscape);
		previousFocus?.focus?.();
	});

	return (
		<div
			id={id}
			role="dialog"
			aria-modal="true"
			aria-label={label}
			class="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#0b1120]/60 backdrop-blur-sm"
		>
			<div
				ref={panel}
				tabindex="-1"
				class="relative w-full md:max-w-[440px] p-6 md:p-8 rounded-lg bg-paper border border-line text-ink shadow-2xl focus:outline-none"
			>
				<button
					id={`${id}-close-button`}
					class="absolute top-3 right-3 size-9 grid place-items-center rounded-md text-muted hover:text-ink hover:bg-ink/5 transition-colors cursor-pointer"
					aria-label="Close"
					onClick={handleClose}
				>
					<CloseSvg />
				</button>
				{children}
			</div>
		</div>
	);
}
