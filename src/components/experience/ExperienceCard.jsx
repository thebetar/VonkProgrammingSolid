import { For } from 'solid-js';
import { Dynamic } from 'solid-js/web';

import { formatDateRange } from '@/utils/date-range';
import SkillChips from '@/components/experience/SkillChips';

const hostname = url => new URL(url).hostname.replace(/^www\./, '');

// One stop on the timeline; the dot is filled for the role I'm in now
export default function ExperienceCard({ small = false, item, headingLevel = 'h3' }) {
	const current = item.endDate === 'Now';

	return (
		<li class="relative pl-8 md:pl-10 pb-12 last:pb-0">
			<span
				aria-hidden="true"
				class={`absolute left-0 top-2.5 size-[11px] rounded-full border-2 border-accent ${current ? 'bg-accent' : 'bg-paper'}`}
			/>

			<div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
				<Dynamic component={headingLevel} class="font-bold tracking-tight text-2xl text-ink">
					{item.name}
				</Dynamic>
				<p class="text-sm text-muted tabular-nums">{formatDateRange(item)}</p>
			</div>
			<p class="mt-1 text-sm text-accent-text">{item.location}</p>

			{item.skills && (
				<div class="mt-3">
					<SkillChips skills={item.skills} />
				</div>
			)}

			<div class="mt-4 max-w-[70ch] text-muted leading-relaxed flex flex-col gap-3">
				{small ? (
					<p class="line-clamp-3">{item.description[0]}</p>
				) : (
					<For each={item.description}>{line => <p>{line}</p>}</For>
				)}
			</div>

			{item.link && (
				<a
					href={item.link}
					class="inline-block mt-3 text-sm text-ink underline underline-offset-4 decoration-line hover:decoration-accent"
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`${hostname(item.link)}, website of ${item.name}`}
				>
					{hostname(item.link)}
				</a>
			)}
		</li>
	);
}
