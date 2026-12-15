import { For } from 'solid-js';

const chipClass = selected =>
	[
		'px-3 py-1.5 rounded-full border text-sm font-medium capitalize transition-colors cursor-pointer',
		selected ? 'bg-accent border-accent text-white' : 'bg-paper border-line text-ink hover:border-accent hover:text-accent-text',
	].join(' ');

// One tag at a time; pressing the selected tag again shows every post
export default function TagFilter({ tags, selected, handleSelect }) {
	const toggle = tag => handleSelect(selected() === tag ? null : tag);

	return (
		<div role="group" aria-label="Filter by tag" class="flex flex-wrap gap-2">
			<button
				type="button"
				class={chipClass(selected() === null)}
				aria-pressed={selected() === null}
				aria-label="All tags"
				onClick={() => handleSelect(null)}
			>
				All
			</button>
			<For each={tags}>
				{tag => (
					<button
						type="button"
						class={chipClass(selected() === tag)}
						aria-pressed={selected() === tag}
						aria-label={tag}
						onClick={() => toggle(tag)}
					>
						{tag}
					</button>
				)}
			</For>
		</div>
	);
}
