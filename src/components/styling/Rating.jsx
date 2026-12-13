import { For } from 'solid-js';

const steps = [1, 2, 3, 4, 5];

export default function Rating({ rating }) {
	return (
		<span class="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
			<For each={steps}>
				{step => (
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill={step <= rating ? '#f5c518' : 'currentColor'}
						class={step <= rating ? '' : 'text-line'}
						width="13"
						height="13"
						viewBox="0 0 16 16"
						aria-hidden="true"
					>
						<polygon points="8 11.43 3.67 14 4.84 9.19 1 5.97 6.05 5.57 8 1 9.95 5.57 15 5.97 11.15 9.19 12.33 14 8 11.43" />
					</svg>
				)}
			</For>
		</span>
	);
}
