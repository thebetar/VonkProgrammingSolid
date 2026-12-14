import { For } from 'solid-js';

import { skills, SkillType } from '@/data/skills';
import { currentStack, resumeTranslations } from '@/data/resume';
import ResumeSection from '@/components/resume/ResumeSection';
import ResumeSkillGroup from '@/components/resume/ResumeSkillGroup';

const groups = [
	SkillType.PROGRAMMING_LANGUAGE,
	SkillType.FRAMEWORK,
	SkillType.DATABASE,
	SkillType.INFRASTRUCTURE,
	SkillType.TOOL,
];

const isCurrent = skill => currentStack.includes(skill.title);

// The resume has no "Other" group: Node.js sits with the languages (as on my GitHub profile), the rest with infrastructure
const groupOf = skill => {
	if (skill.type !== SkillType.OTHER) return skill.type;
	return skill.title === 'Node.js' ? SkillType.PROGRAMMING_LANGUAGE : SkillType.INFRASTRUCTURE;
};

// The skills of my current role go first in each group
function skillsOf(type) {
	const list = skills.filter(skill => groupOf(skill) === type && skill.cv);
	return [...list.filter(isCurrent), ...list.filter(skill => !isCurrent(skill))];
}

export default function ResumeSkills({ language }) {
	const t = () => resumeTranslations[language()];

	return (
		<ResumeSection language={language} label="skills">
			<dl class="flex flex-col gap-2">
				<For each={groups}>
					{type => <ResumeSkillGroup label={() => t().skillGroups[type]} skills={skillsOf(type)} isCurrent={isCurrent} />}
				</For>
			</dl>
		</ResumeSection>
	);
}
