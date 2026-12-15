import { fieldClass, labelClass } from '@/components/general/fields';
import { SearchSvg } from '@/components/Icons';

// The search field of a filterable list (/blogs, /skills)
export default function SearchField({ label, placeholder, query, handleInput }) {
	return (
		<label class={`${labelClass} max-w-xl`}>
			{label}
			<span class="relative block">
				<span class="pointer-events-none absolute left-3.5 top-1/2 mt-0.75 -translate-y-1/2 text-muted">
					<SearchSvg width={17} height={17} />
				</span>
				<input
					type="search"
					name="search"
					aria-label={label}
					placeholder={placeholder}
					autocomplete="off"
					class={`${fieldClass} pl-10 min-h-11`}
					value={query()}
					onInput={event => handleInput(event.currentTarget.value)}
				/>
			</span>
		</label>
	);
}
