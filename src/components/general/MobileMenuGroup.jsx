import { For } from 'solid-js';

import { linkRel, linkTarget } from '@/data/more-links';

export default function MobileMenuGroup({ group, handleClose }) {
	return (
		<div>
			<p class="text-xs font-semibold uppercase tracking-wider text-muted">{group.title}</p>
			<For each={group.links}>
				{link => (
					<a
						href={link.href}
						target={linkTarget(link)}
						rel={linkRel(link)}
						aria-label={link.ariaLabel}
						onClick={handleClose}
						class="block mt-2.5 text-ink hover:text-accent-text transition-colors"
					>
						{link.label}
					</a>
				)}
			</For>
		</div>
	);
}
