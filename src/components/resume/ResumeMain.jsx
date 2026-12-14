import { For } from 'solid-js';

import { resumeTranslations } from '@/data/resume';
import ResumeSection from '@/components/resume/ResumeSection';
import ResumeExperience from '@/components/resume/ResumeExperience';

export default function ResumeMain({ language, mode }) {
	const t = () => resumeTranslations[language()];
	const paragraphs = () => (mode() === 'extended' ? t().extendedSummaryText : t().summaryText);

	return (
		<div class="min-w-0 flex flex-col gap-6">
			<ResumeSection language={language} label="summary">
				<div class="flex flex-col gap-2 text-[12px] leading-[1.5] text-ink">
					<For each={paragraphs()}>{paragraph => <p>{paragraph}</p>}</For>
				</div>
			</ResumeSection>

			<ResumeExperience language={language} mode={mode} />
		</div>
	);
}
