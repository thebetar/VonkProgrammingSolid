// The navy logo disappears on the dark background, so dark mode swaps in a copy with the lighter blue
// that is also used for the last name in the hero (--brand-blue)
export default function Logo() {
	const imageClass = 'h-8 md:h-9 w-auto';

	return (
		<a href="/" aria-label="VonkProgramming home" class="shrink-0">
			<img
				src="/assets/images/logo.webp"
				alt="VonkProgramming"
				width="88"
				height="36"
				class={`${imageClass} dark:hidden`}
			/>
			<img
				src="/assets/images/logo-dark.webp"
				alt="VonkProgramming"
				width="88"
				height="36"
				class={`${imageClass} hidden dark:block`}
			/>
		</a>
	);
}
