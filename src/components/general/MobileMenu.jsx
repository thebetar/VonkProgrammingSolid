import { createSignal, createEffect, onCleanup } from 'solid-js';
import { useLocation } from '@solidjs/router';

import { MenuSvg } from '@/components/Icons';
import { iconButtonClass } from '@/components/general/IconLink';
import MobileMenuPanel from '@/components/general/MobileMenuPanel';

// Phones only: three bars that slide a full-width menu in from the right
export default function MobileMenu() {
	const [open, setOpen] = createSignal(false);
	const location = useLocation();
	let openButton;

	const close = () => setOpen(false);

	// Close when the route changes, e.g. after the browser's back button
	createEffect(() => {
		location.pathname;
		close();
	});

	// While open: no page scrolling behind the menu, and Escape closes it.
	// On close, focus goes back to the three bars so keyboard users keep their place.
	createEffect(() => {
		if (!open()) {
			return;
		}

		const onKey = event => event.key === 'Escape' && close();

		document.body.style.overflow = 'hidden';
		document.addEventListener('keydown', onKey);
		onCleanup(() => {
			document.body.style.overflow = '';
			document.removeEventListener('keydown', onKey);
			openButton?.focus();
		});
	});

	return (
		<div class="md:hidden">
			<button
				ref={openButton}
				type="button"
				aria-label="Open menu"
				aria-expanded={open()}
				aria-controls="mobile-menu"
				onClick={() => setOpen(true)}
				class={`${iconButtonClass} ml-1`}
			>
				<MenuSvg width="22" height="22" />
			</button>

			<MobileMenuPanel open={open} handleClose={close} />
		</div>
	);
}
