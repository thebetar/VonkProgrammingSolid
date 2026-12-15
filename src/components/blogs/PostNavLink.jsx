import { ArrowLeftSvg, ArrowRightSvg } from '@/components/Icons';

const linkClass = next =>
	[
		'group flex flex-col gap-1.5 p-5 rounded-2xl border border-line transition-colors',
		'hover:border-accent/60 hover:bg-surface',
		next ? 'sm:col-start-2 sm:items-end sm:text-right' : '',
	].join(' ');

export default function PostNavLink({ blog, direction }) {
	const next = direction === 'next';
	const label = next ? 'Next post' : 'Previous post';

	return (
		<a href={blog.link} aria-label={`${label}: ${blog.title}`} class={linkClass(next)}>
			<span class="inline-flex items-center gap-1.5 text-sm font-medium text-muted">
				{next ? null : <ArrowLeftSvg width={15} height={15} />}
				{label}
				{next ? <ArrowRightSvg width={15} height={15} /> : null}
			</span>
			<span class="font-semibold leading-snug text-ink group-hover:text-accent-text transition-colors">
				{blog.title}
			</span>
		</a>
	);
}
