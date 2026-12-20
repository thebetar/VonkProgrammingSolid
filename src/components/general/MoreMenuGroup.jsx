import { For } from 'solid-js';

// Literal class names, so Tailwind generates them
const hideClass = { md: 'md:hidden', lg: 'lg:hidden' };

const linkClass = 'block px-3 py-2 rounded-md text-sm text-ink hover:bg-surface transition-colors';

export default function MoreMenuGroup({ group, handleClick }) {
	return (
		<div class="py-1 border-t border-line first:border-0">
			<p class="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-muted">{group.title}</p>
			<For each={group.links}>
				{link => (
					<a
						href={link.href}
						target={link.target || (link.external ? '_blank' : undefined)}
						rel={link.rel || (link.external ? 'noopener noreferrer' : undefined)}
						aria-label={link.ariaLabel}
						onClick={handleClick}
						class={`${linkClass} ${hideClass[link.hideFrom] || ''}`}
					>
						{link.label}
					</a>
				)}
			</For>
		</div>
	);
}
