import { For } from 'solid-js';

const segments = [1, 2, 3, 4, 5];

// A five-step level meter instead of stars
export default function Rating({ rating }) {
	return (
		<span class="flex items-center gap-1" role="img" aria-label={`Level ${rating} of 5`}>
			<For each={segments}>
				{step => <span class={`h-1 w-3.5 rounded-full ${step <= rating ? 'bg-spark' : 'bg-line'}`} />}
			</For>
		</span>
	);
}
