import { createEffect, For } from 'solid-js';
import { useLocation } from '@solidjs/router';

import { info } from '@/data/info';
import { moreLinkGroups } from '@/data/more-links';
import { isActiveRoute } from '@/utils/active-route';
import { CloseSvg } from '@/components/Icons';
import Logo from '@/components/general/Logo';
import MobileMenuGroup from '@/components/general/MobileMenuGroup';
import { iconButtonClass } from '@/components/general/IconLink';
import { primaryButton, outlineButton } from '@/components/general/buttons';

const groups = moreLinkGroups.map(group => ({ ...group, links: group.links.filter(link => !link.compactOnly) }));

// Stays in the DOM so it can slide; `invisible` keeps it out of the tab order when closed.
// Visibility only transitions on close (so it hides after the slide out); on open it is visible at once.
const panelClass = open =>
	[
		'fixed inset-0 z-60 flex flex-col bg-paper overflow-y-auto duration-300 ease-out',
		open ? 'translate-x-0 visible transition-[translate]' : 'translate-x-full invisible transition-[translate,visibility]',
	].join(' ');

export default function MobileMenuPanel({ open, handleClose }) {
	const location = useLocation();
	let closeButton;

	createEffect(() => open() && closeButton.focus({ preventScroll: true }));

	function subscribe() {
		handleClose();
		document.body.dispatchEvent(new Event('open-subscribe'));
	}

	return (
		<div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" class={panelClass(open())}>
			<div class="container flex items-center justify-between h-20 shrink-0">
				<Logo />
				<button ref={closeButton} type="button" aria-label="Close menu" onClick={handleClose} class={iconButtonClass}>
					<CloseSvg width="24" height="24" />
				</button>
			</div>

			<nav aria-label="Pages" class="container mt-4 flex flex-col">
				<For each={info.routes}>
					{route => (
						<a
							href={route.url}
							aria-current={isActiveRoute(location.pathname, route.url) ? 'page' : undefined}
							onClick={handleClose}
							class={`py-2.5 text-2xl font-bold tracking-tight border-b border-line ${
								isActiveRoute(location.pathname, route.url) ? 'text-accent-text' : 'text-heading'
							}`}
						>
							{route.title}
						</a>
					)}
				</For>
			</nav>

			<div class="container mt-8 grid grid-cols-2 gap-6">
				<For each={groups}>{group => <MobileMenuGroup group={group} handleClose={handleClose} />}</For>
			</div>

			<div class="container mt-auto pt-10 pb-8 grid grid-cols-2 gap-3">
				<a href="/contact" onClick={handleClose} class={primaryButton}>
					Contact
				</a>
				<button type="button" onClick={subscribe} class={outlineButton}>
					Subscribe
				</button>
			</div>
		</div>
	);
}
