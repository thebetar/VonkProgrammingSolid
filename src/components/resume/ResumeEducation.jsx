import { For, Show } from 'solid-js';

import { resumeEducation } from '@/data/resume';
import ResumeSection from '@/components/resume/ResumeSection';

export default function ResumeEducation({ language, isExtended }) {
	return (
		<ResumeSection language={language} label="education">
			<ul class="flex flex-col gap-2.5">
				<For each={resumeEducation[language()]}>
					{item => (
						<li class="resume-keep text-[11px] leading-snug text-muted">
							<p class="text-[12px] font-semibold text-ink">{item.name}</p>
							<p class="mt-0.5">
								{item.institution} · {item.startDate}–{item.endDate}
							</p>
							<Show when={isExtended()}>
								<p class="mt-0.5">{item.description}</p>
							</Show>
						</li>
					)}
				</For>
			</ul>
		</ResumeSection>
	);
}
