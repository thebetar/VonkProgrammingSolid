import { For, Show } from 'solid-js';

import { scrollToElement } from '@/utils/scroll';

const linkClass = active =>
	[
		'block -ml-px border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors',
		active ? 'border-accent text-accent-text font-semibold' : 'border-transparent text-muted hover:text-ink',
	].join(' ');

// Scrolls to the heading and moves the focus there, so keyboard and screen reader users continue
// reading from that section; the router does not handle in-page links itself
function jumpTo(event, id) {
	const heading = document.getElementById(id);
	if (!heading) return;

	event.preventDefault();
	history.replaceState(history.state, '', `#${id}`);
	heading.setAttribute('tabindex', '-1');
	scrollToElement(heading);
	heading.focus({ preventScroll: true });
}

export default function TableOfContents({ headings, activeId, sticky = false, showTitle = true }) {
	return (
		<Show when={headings().length > 1}>
			<nav aria-label="Table of contents" class={sticky ? 'sticky top-8' : ''}>
				<Show when={showTitle}>
					<p class="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">On this page</p>
				</Show>
				<ol class="border-l border-line">
					<For each={headings()}>
						{heading => (
							<li>
								<a
									href={`#${heading.id}`}
									aria-label={heading.text}
									aria-current={activeId() === heading.id ? 'location' : undefined}
									class={linkClass(activeId() === heading.id)}
									onClick={event => jumpTo(event, heading.id)}
								>
									{heading.text}
								</a>
							</li>
						)}
					</For>
				</ol>
			</nav>
		</Show>
	);
}
