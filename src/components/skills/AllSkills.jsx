import { For } from 'solid-js';

import { skills, SkillType } from '@/data/skills';
import PageHeader from '@/components/general/PageHeader';
import SkillCard from '@/components/skills/SkillCard';

const skillTypes = Object.values(SkillType).filter(type => skills.some(skill => skill.type === type));

export default function AllSkills() {
	return (
		<section>
			<PageHeader
				title="Skills"
				intro="The languages, frameworks and tools I work with. Each one is rated from one to five."
			/>

			<div class="flex flex-col gap-14">
				<For each={skillTypes}>
					{skillType => (
						<div>
							<h2 class="font-slab font-semibold text-heading text-2xl mb-5">{skillType}</h2>
							<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
								<For each={skills.filter(skill => skill.type === skillType)}>
									{skill => <SkillCard skill={skill} />}
								</For>
							</div>
						</div>
					)}
				</For>
			</div>
		</section>
	);
}
