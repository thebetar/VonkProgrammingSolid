// The first thing keyboard users reach: jumps past the navigation to the page's <main>
function skipToContent(event) {
	event.preventDefault();
	document.getElementById('main-content')?.focus();
}

export default function SkipLink() {
	return (
		<a
			href="#main-content"
			aria-label="Skip to content"
			onClick={skipToContent}
			class={[
				'sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]',
				'focus:px-4 focus:py-2 focus:rounded-md focus:bg-paper focus:text-ink focus:border focus:border-line focus:shadow-lg',
				'text-sm font-semibold',
			].join(' ')}
		>
			Skip to content
		</a>
	);
}
