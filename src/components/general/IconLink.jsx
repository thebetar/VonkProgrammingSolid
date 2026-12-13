export const iconButtonClass = [
	'inline-flex items-center justify-center size-10 rounded-full',
	'text-muted hover:text-ink hover:bg-ink/5 transition-colors cursor-pointer',
].join(' ');

export default function IconLink({ href, label, children, class: extraClass = '' }) {
	const external = href.startsWith('http');

	return (
		<a
			href={href}
			aria-label={label}
			title={label}
			class={`${iconButtonClass} ${extraClass}`}
			target={external ? '_blank' : undefined}
			rel={external ? 'noopener noreferrer' : undefined}
		>
			{children}
		</a>
	);
}
