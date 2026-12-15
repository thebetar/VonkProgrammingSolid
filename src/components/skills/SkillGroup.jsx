import { For } from 'solid-js';

import SkillCard from '@/components/skills/SkillCard';

export default function SkillGroup({ type, skills }) {
	return (
		<div>
			<h2 class="font-bold tracking-tight text-heading text-2xl mb-5">{type}</h2>
			<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
				<For each={skills}>{skill => <SkillCard skill={skill} />}</For>
			</div>
		</div>
	);
}
