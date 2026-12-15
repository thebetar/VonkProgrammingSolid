import { Show } from 'solid-js';

import TableOfContents from '@/components/blogs/TableOfContents';
import { ChevronDownSvg, ListSvg } from '@/components/Icons';

const summaryClass = [
	'flex items-center justify-between gap-3 px-4 py-3 rounded-xl cursor-pointer list-none',
	'text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden',
].join(' ');

// The table of contents below the header on screens without room for the sidebar
export default function TocDisclosure({ headings, activeId }) {
	return (
		<Show when={headings().length > 1}>
			<details class="group max-w-[44rem] mx-auto mt-8 rounded-xl border border-line bg-surface xl:hidden">
				<summary class={summaryClass} aria-label="On this page">
					<span class="inline-flex items-center gap-2">
						<ListSvg width={16} height={16} />
						On this page
					</span>
					<span class="text-muted transition-transform group-open:rotate-180">
						<ChevronDownSvg width={18} height={18} />
					</span>
				</summary>
				<div class="px-4 pb-4">
					<TableOfContents headings={headings} activeId={activeId} showTitle={false} />
				</div>
			</details>
		</Show>
	);
}
