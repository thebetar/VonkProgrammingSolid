import { secondaryButton } from '@/components/general/buttons';

export default function NoBlogsFound({ handleClear }) {
	return (
		<div class="py-12 flex flex-col items-start gap-4">
			<p class="text-lg text-ink">No posts match your search.</p>
			<p class="text-muted">Try fewer or other words, or another tag.</p>
			<button type="button" class={secondaryButton} aria-label="Clear the search and tag filter" onClick={handleClear}>
				Clear the search and tag filter
			</button>
		</div>
	);
}
