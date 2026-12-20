import { For } from 'solid-js';

import { linkRel, linkTarget } from '@/data/more-links';

const linkClass = 'block px-3 py-2 rounded-md text-sm text-ink hover:bg-surface transition-colors';

export default function MoreMenuGroup({ group, handleClick }) {
	return (
		<div class="py-1 border-t border-line first:border-0">
			<p class="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-muted">{group.title}</p>
			<For each={group.links}>
				{link => (
					<a
						href={link.href}
						target={linkTarget(link)}
						rel={linkRel(link)}
						aria-label={link.ariaLabel}
						onClick={handleClick}
						class={`${linkClass} ${link.compactOnly ? 'lg:hidden' : ''}`}
					>
						{link.label}
					</a>
				)}
			</For>
		</div>
	);
}
