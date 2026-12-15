import { info } from '@/data/info';
import HeroPhoto from '@/components/homepage/HeroPhoto';
import HeroActions from '@/components/homepage/HeroActions';
import EmployerLink from '@/components/general/EmployerLink';
import { CodeSvg, LightBulbSvg } from '@/components/Icons';

const { name, jobDescription1, about } = info;

// First name in the logo's magenta, last name in its blue
const [firstName, ...lastNames] = name.split(' ');

export default function Hero() {
	return (
		<section
			id="hero"
			class="grid md:grid-cols-[minmax(0,1fr)_17rem] lg:grid-cols-[minmax(0,1fr)_20rem] items-center gap-x-12 gap-y-8 pt-6 md:pt-14"
		>
			<div class="max-w-[46rem]">
				<p class="text-lg text-muted">Hey, I’m</p>
				<h1 class="mt-1 pb-1 font-extrabold tracking-tight leading-[1.05] text-[clamp(3.25rem,8vw,5.75rem)]">
					<span class="text-brand-pink">{firstName}</span> <span class="text-brand-blue">{lastNames.join(' ')}</span>
				</h1>
				<p class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xl text-ink">
					<span class="inline-flex items-center gap-2">
						<CodeSvg width={22} height={22} />
						{jobDescription1}
					</span>
					<span class="inline-flex items-center gap-2">
						<LightBulbSvg width={22} height={22} />
						<EmployerLink />
					</span>
				</p>
				<div class="mt-7 max-w-[62ch] text-muted leading-relaxed flex flex-col gap-4">{about}</div>
				<HeroActions />
			</div>

			<HeroPhoto />
		</section>
	);
}
