import { info } from '@/data/info';
import HeroActions from '@/components/homepage/HeroActions';

const { name, jobDescription1, jobDescription2, about } = info;

// The oversized closing brace is the brace from the logo: it closes the introduction like a code block
export default function Hero() {
	return (
		<section id="hero" class="grid md:grid-cols-[minmax(0,1fr)_auto] items-center gap-x-10 pt-8 md:pt-16">
			<div class="max-w-[46rem]">
				<h1 class="font-slab font-semibold text-heading leading-[0.95] text-[clamp(3.5rem,10vw,6.75rem)]">
					{name}
					<span class="md:hidden text-spark" aria-hidden="true">
						{'}'}
					</span>
				</h1>
				<p class="mt-5 text-xl md:text-2xl text-ink">
					{jobDescription1} at {jobDescription2}
				</p>
				<div class="mt-8 max-w-[64ch] text-muted leading-relaxed">{about}</div>
				<HeroActions />
			</div>

			<div
				aria-hidden="true"
				class="hidden md:block font-slab font-light text-spark leading-none select-none text-[clamp(20rem,38vw,36rem)] -my-10 -mr-2"
			>
				{'}'}
			</div>
		</section>
	);
}
