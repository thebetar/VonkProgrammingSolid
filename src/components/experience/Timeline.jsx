import { For } from 'solid-js';

import ExperienceCard from '@/components/experience/ExperienceCard';

export default function Timeline({ items, small = false, headingLevel = 'h3' }) {
	return (
		<ol class="relative before:absolute before:left-[5px] before:top-3 before:bottom-3 before:w-px before:bg-line">
			<For each={items}>{item => <ExperienceCard small={small} item={item} headingLevel={headingLevel} />}</For>
		</ol>
	);
}
