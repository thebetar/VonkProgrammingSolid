import { For } from 'solid-js';
import { useLocation } from '@solidjs/router';

import { isActiveRoute } from '@/utils/active-route';

// Literal class names, so Tailwind generates them
const hideClass = { md: 'md:hidden', lg: 'lg:hidden' };
const onlyClass = { md: 'hidden md:block lg:hidden' };

const linkClass = 'block px-3 py-2 rounded-md text-sm hover:bg-surface transition-colors';

export default function MoreMenuGroup({ group, handleClick }) {
	const location = useLocation();

	const isCurrent = link => link.page && isActiveRoute(location.pathname, link.href);

	return (
		// Pages is always the first group and hidden from md, so from md the second group is the top one: no divider
		<div class={`py-1 border-t border-line first:border-0 md:nth-2:border-0 ${hideClass[group.hideFrom] || ''}`}>
			<p class="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-muted">{group.title}</p>
			<For each={group.links}>
				{link => (
					<a
						href={link.href}
						target={link.target || (link.external ? '_blank' : undefined)}
						rel={link.rel || (link.external ? 'noopener noreferrer' : undefined)}
						aria-label={link.ariaLabel}
						aria-current={isCurrent(link) ? 'page' : undefined}
						onClick={handleClick}
						class={`${linkClass} ${hideClass[link.hideFrom] || onlyClass[link.onlyFrom] || ''} ${isCurrent(link) ? 'text-accent-text font-semibold' : 'text-ink'}`}
					>
						{link.label}
					</a>
				)}
			</For>
		</div>
	);
}
