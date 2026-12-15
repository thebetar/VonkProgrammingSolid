import { For } from 'solid-js';

import { formatDate } from '@/utils/format-date';
import NowItem from '@/components/now/NowItem';

export default function NowList({ items, updated }) {
	return (
		<section aria-label="What I am working on" class="max-w-[52rem]">
			<p class="text-sm text-muted pb-6 mb-7 border-b border-line">
				Last updated <time datetime={updated}>{formatDate(updated)}</time>
			</p>
			<ul>
				<For each={items}>{item => <NowItem item={item} />}</For>
			</ul>
		</section>
	);
}
