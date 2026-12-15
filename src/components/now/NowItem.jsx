const linkClass = 'inline-block mt-3 text-sm text-accent-text underline underline-offset-4 decoration-1 hover:decoration-2';

export default function NowItem({ item }) {
	const external = item.link.startsWith('http');

	return (
		<li class="py-7 first:pt-0 border-b border-line last:border-b-0">
			<h2 class="font-bold tracking-tight text-[1.5rem] leading-tight text-ink">{item.title}</h2>
			<p class="mt-2 text-muted leading-relaxed max-w-[70ch]">{item.description}</p>
			<a
				href={item.link}
				aria-label={item.linkLabel}
				class={linkClass}
				target={external ? '_blank' : undefined}
				rel={external ? 'noopener noreferrer' : undefined}
			>
				{item.linkLabel}
			</a>
		</li>
	);
}
