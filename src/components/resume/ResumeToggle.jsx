import { For } from 'solid-js';

// Segmented control used for the language and version switches; `options` is an accessor so labels can follow the language
export default function ResumeToggle({ options, value, setValue, class: extraClass = '' }) {
	const buttonClass = active =>
		[
			'flex-1 px-3 py-1.5 text-sm font-semibold rounded-md transition-colors cursor-pointer',
			active ? 'bg-heading text-paper' : 'text-muted hover:text-ink',
		].join(' ');

	return (
		<div class={`flex gap-1 p-1 rounded-lg bg-ink/5 border border-line ${extraClass}`}>
			<For each={options()}>
				{option => (
					<button
						class={buttonClass(value() === option.value)}
						onClick={() => setValue(option.value)}
						aria-label={option.ariaLabel}
						aria-pressed={value() === option.value}
					>
						{option.label}
					</button>
				)}
			</For>
		</div>
	);
}
