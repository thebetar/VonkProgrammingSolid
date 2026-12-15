import { For } from 'solid-js';

// rel="external" stops the router from handling the feed as an app route
const links = [
	{ href: '/now', label: 'Now', ariaLabel: 'Now: what I am working on' },
	{ href: '/feed.xml', label: 'RSS feed', ariaLabel: 'RSS feed of the blog', rel: 'external' },
];

export default function FooterLinks() {
	return (
		<nav aria-label="Footer" class="flex gap-5">
			<For each={links}>
				{link => (
					<a
						href={link.href}
						rel={link.rel}
						aria-label={link.ariaLabel}
						class="underline underline-offset-4 hover:text-ink transition-colors"
					>
						{link.label}
					</a>
				)}
			</For>
		</nav>
	);
}
