import { For } from 'solid-js';

import { getTagColor } from '@/data/blog-tags';

export default function TagList({ tags }) {
	const sortedTags = [...tags].sort((a, b) => a.localeCompare(b));

	return (
		<ul class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" aria-label="Tags">
			<For each={sortedTags}>
				{tag => (
					<li class="inline-flex items-center gap-1.5 capitalize">
						<span class={`size-2 rounded-full bg-${getTagColor(tag)}-500`} aria-hidden="true" />
						{tag}
					</li>
				)}
			</For>
		</ul>
	);
}
