import { For } from 'solid-js';

import { resumeExperience } from '@/data/resume';
import ResumeSection from '@/components/resume/ResumeSection';
import ResumeEntry from '@/components/resume/ResumeEntry';

// A timeline like the experience page; assignments (ING, SVB) sit inside the consultancy they were done for
export default function ResumeExperience({ language, mode }) {
	const isExtended = () => mode() === 'extended';
	const visible = () => resumeExperience[language()].filter(item => isExtended() || !item.extendedOnly);
	const roles = () => visible().filter(item => !item.parent);
	const assignmentsOf = name => visible().filter(item => item.parent === name);

	return (
		<ResumeSection language={language} label="experience">
			<ol class="ml-1">
				<For each={roles()}>
					{item => <ResumeEntry item={item} assignments={assignmentsOf(item.name)} isExtended={isExtended} />}
				</For>
			</ol>
		</ResumeSection>
	);
}
