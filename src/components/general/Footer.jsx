import { info } from '@/data/info';
import { ArrowUpSvg } from '@/components/Icons';

const year = new Date().getFullYear();

// Visitors who ask their OS for less motion jump to the top instead of scrolling
function scrollToTop() {
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
}

export default function Footer() {
	return (
		<footer class="container w-full mt-16 md:mt-24">
			<div class="border-t border-line py-6 flex items-center justify-between gap-4 text-sm text-muted">
				<p>
					© {year} {info.name} · <span class="text-ink font-semibold">VonkProgramming</span>
				</p>
				<button
					type="button"
					aria-label="Back to the top of the page"
					onClick={scrollToTop}
					class="inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap hover:text-ink transition-colors cursor-pointer"
				>
					Back to top <ArrowUpSvg width="14" height="14" />
				</button>
			</div>
		</footer>
	);
}
