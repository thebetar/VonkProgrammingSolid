import { For } from 'solid-js';

// `small` is the tighter variant used on the printed resume
export default function SkillChips({ skills, small = false }) {
	const chipClass = [
		'rounded-md border border-line text-muted',
		small ? 'text-[10px] leading-none px-1.5 py-[3px]' : 'text-xs px-2 py-0.5',
	].join(' ');

	return (
		<ul class={`flex flex-wrap ${small ? 'gap-1' : 'gap-1.5'}`} aria-label="Technologies">
			<For each={skills}>{skill => <li class={chipClass}>{skill}</li>}</For>
		</ul>
	);
}
