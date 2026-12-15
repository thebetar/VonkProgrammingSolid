import { info } from '@/data/info';
import ResumeContacts from '@/components/resume/ResumeContacts';
import EmployerLink from '@/components/general/EmployerLink';
import { CodeSvg, LightBulbSvg } from '@/components/Icons';

// Same name treatment as the hero: first name in the logo's magenta, last name in its blue
const [firstName, ...lastNames] = info.name.split(' ');

export default function ResumeHeader() {
	return (
		<header class="flex items-start justify-between gap-8 pb-5 border-b border-line">
			<div class="min-w-0">
				<h1 class="font-extrabold tracking-tight leading-none text-[44px]">
					<span class="text-brand-pink">{firstName}</span> <span class="text-brand-blue">{lastNames.join(' ')}</span>
				</h1>
				<p class="mt-2.5 flex items-center gap-x-4 text-[15px] text-ink">
					<span class="inline-flex items-center gap-1.5">
						<CodeSvg width={16} height={16} />
						{info.jobDescription1}
					</span>
					<span class="inline-flex items-center gap-1.5">
						<LightBulbSvg width={16} height={16} />
						<EmployerLink />
					</span>
				</p>
				<ResumeContacts />
			</div>

			<img
				src="/assets/images/lars-vonk-400.webp"
				width="400"
				height="500"
				alt="Portrait of Lars Vonk"
				class="shrink-0 w-[96px] aspect-[4/5] object-cover rounded-xl bg-[#24447f]"
			/>
		</header>
	);
}
