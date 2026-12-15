import { For } from 'solid-js';

const chipClass = selected =>
	[
		'px-3 py-1.5 rounded-full border text-sm font-medium first-letter:uppercase transition-colors cursor-pointer',
		selected ? 'bg-accent border-accent text-white' : 'bg-paper border-line text-ink hover:border-accent hover:text-accent-text',
	].join(' ');

// One option at a time (blog tags, skill categories); pressing the selected one again shows everything.
// first-letter:uppercase instead of capitalize, so "E-commerce" does not become "E-Commerce"
export default function FilterChips({ options, selected, handleSelect, label, allLabel }) {
	const toggle = option => handleSelect(selected() === option ? null : option);

	return (
		<div role="group" aria-label={label} class="flex flex-wrap gap-2">
			<button
				type="button"
				class={chipClass(selected() === null)}
				aria-pressed={selected() === null}
				aria-label={allLabel}
				onClick={() => handleSelect(null)}
			>
				All
			</button>
			<For each={options}>
				{option => (
					<button
						type="button"
						class={chipClass(selected() === option)}
						aria-pressed={selected() === option}
						aria-label={option}
						onClick={() => toggle(option)}
					>
						{option}
					</button>
				)}
			</For>
		</div>
	);
}
