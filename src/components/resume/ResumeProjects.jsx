import { For } from 'solid-js';

import { resumeProjects } from '@/data/resume';
import ResumeSection from '@/components/resume/ResumeSection';
import ResumeProject from '@/components/resume/ResumeProject';

// Recent work from my GitHub: one row each on the compact version, described in full on the extended one
export default function ResumeProjects({ language, isExtended }) {
	return (
		<ResumeSection language={language} label="projects">
			<ul class={`flex flex-col ${isExtended() ? 'gap-2.5' : 'gap-1'}`}>
				<For each={resumeProjects[language()]}>
					{project => <ResumeProject project={project} isExtended={isExtended} />}
				</For>
			</ul>
		</ResumeSection>
	);
}
