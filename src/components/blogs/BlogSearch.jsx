import { fieldClass, labelClass } from '@/components/general/fields';
import { SearchSvg } from '@/components/Icons';

export default function BlogSearch({ query, handleInput }) {
	return (
		<label class={`${labelClass} max-w-xl`}>
			Search the blog
			<span class="relative block">
				<span class="pointer-events-none absolute left-3.5 top-1/2 mt-0.75 -translate-y-1/2 text-muted">
					<SearchSvg width={17} height={17} />
				</span>
				<input
					type="search"
					name="search"
					aria-label="Search the blog"
					placeholder="Title, topic or keyword"
					autocomplete="off"
					class={`${fieldClass} pl-10 min-h-11`}
					value={query()}
					onInput={event => handleInput(event.currentTarget.value)}
				/>
			</span>
		</label>
	);
}
