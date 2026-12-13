import { For } from 'solid-js';

import { getTagColor } from '@/data/blog-tags';

export default function TagList({ tags }) {
	const sortedTags = [...tags].sort((a, b) => a.localeCompare(b));

	return (
		<ul class="flex flex-wrap gap-2" aria-label="Tags">
			<For each={sortedTags}>
				{tag => (
					<li class={`text-xs text-white capitalize px-2 py-1 rounded-md font-semibold bg-${getTagColor(tag)}-700`}>
						{tag}
					</li>
				)}
			</For>
		</ul>
	);
}
