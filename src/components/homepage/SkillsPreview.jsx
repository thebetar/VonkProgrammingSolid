import { For } from 'solid-js';

import { skills } from '@/data/skills';
import SkillCard from '@/components/skills/SkillCard';
import HomeSection from '@/components/homepage/HomeSection';

export default function SkillsPreview() {
	return (
		<HomeSection id="skills" title="Skills" link="/skills" linkLabel="Check all of my skills">
			<div class="grid grid-cols-2 lg:grid-cols-3 gap-3">
				<For each={skills.filter(skill => skill.featured)}>{skill => <SkillCard skill={skill} />}</For>
			</div>
		</HomeSection>
	);
}
