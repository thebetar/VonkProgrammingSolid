import { For, Show } from 'solid-js';

import ResumeEntryHeading from '@/components/resume/ResumeEntryHeading';
import ResumeAssignment from '@/components/resume/ResumeAssignment';
import SkillChips from '@/components/experience/SkillChips';
import { entryText } from '@/components/resume/entry-text';

// One stop on the timeline; the dot is filled for the role I'm in now. The compact version leaves out the
// technology chips, since the skills column lists them too
export default function ResumeEntry({ item, assignments, isExtended }) {
	const current = ['Present', 'Heden'].includes(item.endDate);

	return (
		<li class="relative pl-5 pb-3 last:pb-0 border-l border-line last:border-transparent">
			<span
				aria-hidden="true"
				class={`absolute -left-[5px] top-[4px] size-[9px] rounded-full border-2 border-accent ${current ? 'bg-accent' : 'bg-paper'}`}
			/>

			<div class="resume-keep">
				<ResumeEntryHeading item={item} />
				<Show when={isExtended()}>
					<div class="mt-1.5">
						<SkillChips skills={item.skills} small={true} />
					</div>
				</Show>
				<p class="mt-1.5 text-[12px] leading-[1.45] text-muted">{entryText(item, isExtended())}</p>
			</div>

			<Show when={assignments.length > 0}>
				<ul class="mt-2.5 flex flex-col gap-2">
					<For each={assignments}>{assignment => <ResumeAssignment item={assignment} isExtended={isExtended} />}</For>
				</ul>
			</Show>
		</li>
	);
}
