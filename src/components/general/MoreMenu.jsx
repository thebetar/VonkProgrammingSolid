import { createSignal, createEffect, onCleanup, For, Show } from 'solid-js';

import { moreLinkGroups } from '@/data/more-links';
import { ChevronDownSvg } from '@/components/Icons';
import MoreMenuGroup from '@/components/general/MoreMenuGroup';

// The blog post page and the header both open the subscribe popup in Layout with this event
function openSubscribe() {
	document.body.dispatchEvent(new Event('open-subscribe'));
}

export default function MoreMenu() {
	const [open, setOpen] = createSignal(false);
	let container;

	const close = () => setOpen(false);

	// Close on a click outside the menu or on Escape, only while it is open
	createEffect(() => {
		if (!open()) {
			return;
		}

		const onClick = event => !container.contains(event.target) && close();
		const onKey = event => event.key === 'Escape' && close();

		document.addEventListener('click', onClick);
		document.addEventListener('keydown', onKey);
		onCleanup(() => {
			document.removeEventListener('click', onClick);
			document.removeEventListener('keydown', onKey);
		});
	});

	function subscribe() {
		close();
		openSubscribe();
	}

	return (
		<div ref={container} class="relative">
			<button
				type="button"
				aria-label="Menu"
				aria-haspopup="true"
				aria-expanded={open()}
				onClick={() => setOpen(!open())}
				class={[
					'inline-flex items-center gap-1 px-1.5 lg:px-2 py-2 text-[0.9375rem] transition-colors cursor-pointer',
					open() ? 'text-ink' : 'text-muted hover:text-ink',
				].join(' ')}
			>
				<span class="md:hidden">Menu</span>
				<span class="hidden md:inline">More</span>
				<span class={`transition-transform ${open() ? 'rotate-180' : ''}`}>
					<ChevronDownSvg width="14" height="14" />
				</span>
			</button>

			<Show when={open()}>
				<div class="absolute right-0 mt-2 w-60 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-lg border border-line bg-paper shadow-lg p-2 z-50">
					<For each={moreLinkGroups}>{group => <MoreMenuGroup group={group} handleClick={close} />}</For>
					<button
						type="button"
						aria-label="Subscribe to the blog"
						onClick={subscribe}
						class="lg:hidden mt-1 border-t border-line w-full text-left px-3 py-2 rounded-md text-sm text-accent-text font-semibold hover:bg-surface cursor-pointer"
					>
						Subscribe to the blog
					</button>
				</div>
			</Show>
		</div>
	);
}
