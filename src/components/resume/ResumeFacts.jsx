import { For } from 'solid-js';

import ResumeSection from '@/components/resume/ResumeSection';

// A short list of names with a detail on the right, such as certifications with their year
export default function ResumeFacts({ language, label, data, detail }) {
	return (
		<ResumeSection language={language} label={label}>
			<ul class="flex flex-col gap-1 text-[11.5px] leading-snug">
				<For each={data[language()]}>
					{item => (
						<li class="flex justify-between gap-3">
							<span class="text-ink">{item.name}</span>
							<span class="shrink-0 text-muted tabular-nums">{item[detail]}</span>
						</li>
					)}
				</For>
			</ul>
		</ResumeSection>
	);
}
