import { For } from 'solid-js';

export default function SkillChips({ skills }) {
	return (
		<ul class="flex flex-wrap gap-1.5" aria-label="Technologies">
			<For each={skills}>
				{skill => <li class="text-xs px-2 py-0.5 rounded-md border border-line text-muted">{skill}</li>}
			</For>
		</ul>
	);
}
