import { secondaryButton } from '@/components/general/buttons';

// The empty state of a filtered list, with a button that clears the search and the filter
export default function NoResults({ message, hint, clearLabel, handleClear }) {
	return (
		<div class="py-12 px-6 flex flex-col items-center gap-4 text-center rounded-2xl border border-dashed border-line">
			<p class="text-lg text-ink">{message}</p>
			<p class="text-muted">{hint}</p>
			<button type="button" class={secondaryButton} aria-label={clearLabel} onClick={handleClear}>
				{clearLabel}
			</button>
		</div>
	);
}
