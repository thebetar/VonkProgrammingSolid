import { ChevronLeftSvg } from '@/components/Icons';

export default function BackLink({ href = '/', label = 'Home' }) {
	return (
		<a
			href={href}
			aria-label={`Back to ${label.toLowerCase()}`}
			class="inline-flex items-center gap-1 -ml-1 text-sm text-muted hover:text-ink transition-colors"
		>
			<ChevronLeftSvg width={16} height={16} />
			{label}
		</a>
	);
}
